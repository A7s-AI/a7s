#!/usr/bin/env node
// @ts-check
/**
 * Read-only static telemetry & privacy code auditor for web repositories.
 * Zero external dependencies. Scans source and web config files only
 * (never executes target code and never reads local credential files).
 *
 * Checks:
 *  1. DOUBLE_MOUNT            - Duplicate analytics script tags or manual SPA pageview double-counting
 *  2. PII_IN_EVENT            - Personal data keys/emails passed into analytics event calls
 *  3. SECRET_EXPOSURE         - Hardcoded analytics secret keys or client-exposed secret env prefixes
 *  4. PASSIVE_BOUNCE_TRAP     - Passive scroll/intersection/impression handlers firing custom events
 *  5. PROXY_CSP_IP_NOTICE     - First-party analytics proxy / CSP alignment and client IP forwarding caveats
 *
 * Usage:
 *   node audit-telemetry.js [repo-path] [--json]
 */

'use strict';

const { existsSync, readdirSync, readFileSync, statSync } = require('node:fs');
const path = require('node:path');

const IGNORED_DIRS = new Set([
  '.git',
  'node_modules',
  '.next',
  '.nuxt',
  '.svelte-kit',
  '.astro',
  '.vercel',
  '.output',
  'dist',
  'build',
  'out',
  'target',
  'coverage',
  '.turbo',
  '.cache',
  'vendor',
  '__pycache__',
  '.venv',
  'venv',
]);

const CODE_EXTS = new Set([
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.ts',
  '.tsx',
  '.mts',
  '.cts',
  '.html',
  '.htm',
  '.astro',
  '.vue',
  '.svelte',
  '.njk',
  '.ejs',
  '.hbs',
  '.erb',
  '.twig',
  '.php',
  '.tmpl',
  '.json',
  '.toml',
  '.conf',
]);

const MAX_FILE_BYTES = 512 * 1024;

const SCRIPT_PATTERNS = [
  { provider: 'a7s', regex: /\/js\/a7s(?:-quality)?(?:-privacy)?\.js|data-site\s*=\s*["']s_/gi },
  { provider: 'ga4', regex: /googletagmanager\.com\/gtag\/js|gtag\(\s*['"]config['"]/gi },
  { provider: 'gtm', regex: /googletagmanager\.com\/gtm\.js/gi },
  { provider: 'plausible', regex: /plausible\.io\/js\/script|data-domain\s*=/gi },
  { provider: 'umami', regex: /umami\.is\/script\.js|data-website-id\s*=/gi },
  { provider: 'fathom', regex: /cdn\.usefathom\.com\/script\.js/gi },
  { provider: 'simple-analytics', regex: /scripts\.simpleanalyticscdn\.com\/latest\.js/gi },
  { provider: 'cloudflare', regex: /static\.cloudflareinsights\.com\/beacon\.min\.js/gi },
];

const EVENT_CALL_REGEX =
  /\b(?:window\.)?(?:a7s|gtag|plausible|umami\.track|posthog\.capture|fathom\.trackEvent|sa_event)\s*\(([^;\n]{0,300})/g;

const PII_KEY_REGEX =
  /\b(email|e_mail|user_?email|phone|phone_?number|mobile|tel|user_?id|userId|account_?id|full_?name|first_?name|last_?name|customer_?name|password|passwd|secret|ssn|ip_?address|street_?address)\s*:/i;

const EMAIL_LITERAL_REGEX = /['"][A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}['"]/;

const PASSIVE_TOKENS = new Set([
  'impression',
  'impressions',
  'viewed',
  'view',
  'views',
  'seen',
  'scroll',
  'scrolled',
  'viewport',
  'visible',
  'loaded',
  'mounted',
  'mount',
  'rendered',
  'heartbeat',
  'ping',
]);

/**
 * Check whether an analytics event name represents a passive/impression event.
 * Splits camelCase, snake_case, kebab-case, and dotted names into tokens to avoid false positives like "preview".
 * @param {string} rawSnippet
 */
function hasPassiveEventName(rawSnippet) {
  const strMatch = rawSnippet.match(/^\s*['"`]([^'"`]+)['"`]/);
  if (!strMatch) return false;
  const tokens = strMatch[1]
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return tokens.some((t) => PASSIVE_TOKENS.has(t));
}

const PASSIVE_CONTEXT_REGEX =
  /IntersectionObserver|addEventListener\s*\(\s*['"]scroll['"]|onScroll\b|useEffect\s*\(/i;

const SECRET_PATTERNS = [
  { label: 'A7s secret key literal (a7s_sk_...)', regex: /\ba7s_sk_[A-Za-z0-9_-]{12,}\b/g },
  { label: 'A7s bearer API key literal (a7s_...)', regex: /Bearer\s+a7s_[A-Za-z0-9_-]{12,}\b/g },
  {
    label: 'Secret key exposed via client-bundled env prefix',
    regex: /\b(?:NEXT_PUBLIC|VITE|PUBLIC|REACT_APP|NUXT_PUBLIC)_[A-Z0-9_]*(?:A7S_SECRET|ANALYTICS_SECRET|API_KEY_SECRET)[A-Z0-9_]*\b/g,
  },
];

/**
 * Recursively collect candidate source/config files (read-only; never inspects hidden credential files).
 * @param {string} rootDir
 * @returns {string[]}
 */
function collectFiles(rootDir) {
  /** @type {string[]} */
  const out = [];
  /** @param {string} dir */
  function walk(dir) {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry.isSymbolicLink()) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (IGNORED_DIRS.has(entry.name)) continue;
        walk(full);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        const base = entry.name.toLowerCase();
        if (
          CODE_EXTS.has(ext) ||
          base === 'vercel.json' ||
          base === 'netlify.toml' ||
          base === '_headers'
        ) {
          try {
            const st = statSync(full);
            if (st.size > 0 && st.size <= MAX_FILE_BYTES) out.push(full);
          } catch {
            // ignore unreadable files
          }
        }
      }
    }
  }
  walk(rootDir);
  return out;
}

/**
 * Convert character index to 1-based line number.
 * @param {string} text
 * @param {number} index
 */
function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

/**
 * Run all telemetry checks against a directory.
 * @param {string} targetDir
 */
function auditRepository(targetDir) {
  const absRoot = path.resolve(targetDir);
  if (!existsSync(absRoot)) {
    throw new Error(`Target directory does not exist: ${absRoot}`);
  }

  const files = collectFiles(absRoot);
  /** @type {Array<{rule:string, severity:'high'|'medium'|'low'|'info', file:string, line:number, message:string, recommendation:string}>} */
  const findings = [];
  /** @type {Record<string, Array<{file:string, line:number}>>} */
  const scriptMounts = {};
  let hasA7sScript = false;
  let hasProxyRewrite = false;
  let hasCspHeader = false;
  let cspAllowsA7s = false;

  for (const full of files) {
    const rel = path.relative(absRoot, full);
    const isTestOrFixture =
      /(?:^|\/)(?:__tests__|tests?|fixtures?|examples?|mocks?)\//i.test(rel) ||
      /\.(?:test|spec)\.[cm]?[jt]sx?$/i.test(rel);

    let content;
    try {
      content = readFileSync(full, 'utf8');
    } catch {
      continue;
    }

    // 1. Track script mounts (skip test fixtures)
    if (!isTestOrFixture) {
      for (const { provider, regex } of SCRIPT_PATTERNS) {
        regex.lastIndex = 0;
        const matches = [...content.matchAll(regex)];
        if (matches.length > 0) {
          if (provider === 'a7s') hasA7sScript = true;
          scriptMounts[provider] ||= [];
          for (const m of matches) {
            scriptMounts[provider].push({ file: rel, line: lineNumberAt(content, m.index ?? 0) });
          }
          // Duplicate tag inside the same file
          if (provider === 'a7s' && matches.length > 1) {
            const scriptTagCount = (content.match(/<script\b[^>]*a7s(?:-quality)?(?:-privacy)?\.js/gi) || []).length;
            if (scriptTagCount > 1) {
              findings.push({
                rule: 'DOUBLE_MOUNT',
                severity: 'high',
                file: rel,
                line: lineNumberAt(content, matches[1].index ?? 0),
                message: `Multiple A7s tracker <script> tags (${scriptTagCount}) found in the same file.`,
                recommendation: 'Keep a single tracker tag with the configured script path, queue stub, privacy options and consent controls.',
              });
            }
          }
        }
      }

      // Check manual SPA pageview calls alongside auto-tracking a7s.js
      if (/\ba7s\s*\(\s*['"]pageview['"]/i.test(content)) {
        const m = content.match(/\ba7s\s*\(\s*['"]pageview['"]/i);
        findings.push({
          rule: 'DOUBLE_MOUNT',
          severity: 'high',
          file: rel,
          line: lineNumberAt(content, m?.index ?? 0),
          message: 'Manual a7s("pageview") call detected; a7s.js already tracks SPA route transitions automatically.',
          recommendation: 'Remove manual pageview triggers to avoid double-counting pageviews on client-side navigation.',
        });
      }
    }

    // 2. Scan analytics event calls for PII & passive bounce-rate traps
    if (!isTestOrFixture) {
      EVENT_CALL_REGEX.lastIndex = 0;
      let match;
      while ((match = EVENT_CALL_REGEX.exec(content)) !== null) {
        const argsSnippet = match[1] ?? '';
        const ln = lineNumberAt(content, match.index);

        const piiKeyMatch = argsSnippet.match(PII_KEY_REGEX);
        if (piiKeyMatch || EMAIL_LITERAL_REGEX.test(argsSnippet)) {
          findings.push({
            rule: 'PII_IN_EVENT',
            severity: 'high',
            file: rel,
            line: ln,
            message: `Potential PII (${piiKeyMatch ? `key "${piiKeyMatch[1]}"` : 'literal email'}) passed inside analytics call.`,
            recommendation: 'Strip personal identifiers (emails, phone numbers, names, user IDs) before emitting analytics events.',
          });
        }

        if (hasPassiveEventName(argsSnippet)) {
          const contextStart = Math.max(0, match.index - 240);
          const surrounding = content.slice(contextStart, match.index + 80);
          const severity = PASSIVE_CONTEXT_REGEX.test(surrounding) ? 'medium' : 'low';
          findings.push({
            rule: 'PASSIVE_BOUNCE_TRAP',
            severity,
            file: rel,
            line: ln,
            message: 'Passive/impression-style custom event detected; interactive analytics tools count custom events as session engagement.',
            recommendation: 'Avoid mirroring passive viewport/impression pings as custom events so bounce rates stay accurate; use built-in scroll/engagement metrics instead.',
          });
        }
      }
    }

    // 3. Scan for hardcoded secrets or client-exposed secret env prefixes in source files
    if (!isTestOrFixture) {
      for (const { label, regex } of SECRET_PATTERNS) {
        regex.lastIndex = 0;
        let m;
        while ((m = regex.exec(content)) !== null) {
          const token = m[0];
          if (/your_|example|placeholder|xxxx|0000/i.test(token)) continue;
          findings.push({
            rule: 'SECRET_EXPOSURE',
            severity: 'high',
            file: rel,
            line: lineNumberAt(content, m.index),
            message: `${label} found in repository file.`,
            recommendation: 'Move secrets to server-only environment variables (e.g. A7S_SECRET_KEY) and rotate any key that was committed.',
          });
        }
      }
    }

    // 4. First-party proxy & CSP checks
    if (!isTestOrFixture) {
      if (
        /data-api\s*=\s*["'][^"']+["']/i.test(content) ||
        (/a7s\.ai\/api\/event/i.test(content) && /rewrite|proxy_pass|destination/i.test(content))
      ) {
        hasProxyRewrite = true;
        const m = content.match(/data-api\s*=|a7s\.ai\/api\/event/i);
        findings.push({
          rule: 'PROXY_CSP_IP_NOTICE',
          severity: 'info',
          file: rel,
          line: lineNumberAt(content, m?.index ?? 0),
          message: 'First-party analytics proxy configuration detected.',
          recommendation: 'Verify that the chosen A7s script path and /api/event are proxied cleanly, preserve User-Agent headers, and confirm whether your analytics backend honors proxy client-IP headers so country breakdowns and per-IP rate limits remain accurate.',
        });
      }

      if (/Content-Security-Policy/i.test(content)) {
        hasCspHeader = true;
        if (/a7s\.ai/i.test(content)) cspAllowsA7s = true;
      }
    }
  }

  // Cross-file duplicate check for a7s mounts across multiple layouts/pages
  const a7sFiles = [...new Set((scriptMounts.a7s || []).map((x) => x.file))];
  if (a7sFiles.length > 1) {
    findings.push({
      rule: 'DOUBLE_MOUNT',
      severity: 'medium',
      file: a7sFiles.join(', '),
      line: scriptMounts.a7s[0].line,
      message: `a7s script references appear across ${a7sFiles.length} different files.`,
      recommendation: 'Verify these files are mutually exclusive layouts (e.g. separate route groups) rather than nested layouts that would load a7s.js twice.',
    });
  }

  if (hasA7sScript && hasCspHeader && !cspAllowsA7s && !hasProxyRewrite) {
    findings.push({
      rule: 'PROXY_CSP_IP_NOTICE',
      severity: 'medium',
      file: '(CSP configuration)',
      line: 1,
      message: 'Content-Security-Policy detected without an explicit a7s.ai allowance or first-party proxy.',
      recommendation: 'Add https://a7s.ai to script-src and connect-src in your CSP, or route analytics events through a same-origin proxy.',
    });
  }

  const severityOrder = { high: 0, medium: 1, low: 2, info: 3 };
  findings.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  const counts = { high: 0, medium: 0, low: 0, info: 0 };
  for (const f of findings) counts[f.severity]++;

  const detectedProviders = Object.keys(scriptMounts);
  /** @type {string[]} */
  const notes = [];
  if (files.length === 0) {
    notes.push(
      'No supported web source or config files were found. This auditor only checks web analytics instrumentation and related privacy/CSP rules; it does not perform general backend or non-web secret scanning (e.g. Rust, Go, Java).'
    );
  } else if (detectedProviders.length === 0 && findings.length === 0) {
    notes.push(
      'No web analytics scripts were detected across the scanned web/config files. This auditor is scoped to web telemetry and privacy rules and does not perform general backend or non-web secret scanning.'
    );
  }

  return {
    root: absRoot,
    scope: 'web-telemetry',
    scannedFiles: files.length,
    detectedProviders,
    summary: counts,
    notes,
    findings,
  };
}

/**
 * Format an audit report as Markdown.
 * @param {ReturnType<typeof auditRepository>} report
 */
function formatMarkdown(report) {
  const lines = [
    `# Telemetry Code Audit Report`,
    ``,
    `- **Repository**: \`${report.root}\``,
    `- **Scope**: Web analytics & telemetry only (not a general backend/non-web secret scanner)`,
    `- **Files scanned**: ${report.scannedFiles}`,
    `- **Detected analytics scripts**: ${report.detectedProviders.length ? report.detectedProviders.join(', ') : 'none'}`,
    `- **Findings**: ${report.summary.high} high · ${report.summary.medium} medium · ${report.summary.low} low · ${report.summary.info} info`,
    ``,
  ];

  if (report.findings.length === 0) {
    if (report.scannedFiles === 0) {
      lines.push(
        'No supported web source or config files were found in this repository. This auditor only covers web telemetry and privacy checks (it does not scan non-web languages such as Rust/Go/Java for general backend secrets).'
      );
    } else if (report.detectedProviders.length === 0) {
      lines.push(
        `No web telemetry bugs, PII leaks, or analytics secret exposures detected across ${report.scannedFiles} scanned web/config file(s) (no web analytics scripts detected). Note: this auditor is scoped to web analytics stacks and does not perform general backend or non-web secret scanning.`
      );
    } else {
      lines.push('No web telemetry bugs, PII leaks, or analytics secret exposures detected.');
    }
    return lines.join('\n');
  }

  lines.push('| Severity | Rule | Location | Issue | Recommendation |');
  lines.push('| :--- | :--- | :--- | :--- | :--- |');
  for (const f of report.findings) {
    lines.push(
      `| **${f.severity.toUpperCase()}** | \`${f.rule}\` | \`${f.file}:${f.line}\` | ${f.message.replace(/\|/g, '\\|')} | ${f.recommendation.replace(/\|/g, '\\|')} |`
    );
  }
  return lines.join('\n');
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const targetArg = args.find((a) => !a.startsWith('-')) || '.';

try {
  const report = auditRepository(targetArg);
  console.log(asJson ? JSON.stringify(report, null, 2) : formatMarkdown(report));
} catch (err) {
  console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
