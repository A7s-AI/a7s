#!/usr/bin/env node
// @ts-check
/**
 * Read-only local AI crawler, robots.txt, llms.txt, sitemap, and SEO metadata auditor.
 * Zero external dependencies. Never executes target project code or makes network calls.
 *
 * Evaluates 10 major AI user agents split cleanly into:
 *  - Live Search & Citation Fetchers (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User)
 *  - Model Training Crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot)
 *
 * Usage:
 *   node audit-ai-crawlers.mjs [repo-path] [--json]
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const AI_AGENTS = [
  { name: 'OAI-SearchBot', role: 'search-citation', vendor: 'OpenAI' },
  { name: 'ChatGPT-User', role: 'live-fetch', vendor: 'OpenAI' },
  { name: 'Claude-SearchBot', role: 'search-citation', vendor: 'Anthropic' },
  { name: 'Claude-User', role: 'live-fetch', vendor: 'Anthropic' },
  { name: 'PerplexityBot', role: 'search-citation', vendor: 'Perplexity' },
  { name: 'Perplexity-User', role: 'live-fetch', vendor: 'Perplexity' },
  { name: 'GPTBot', role: 'training', vendor: 'OpenAI' },
  { name: 'ClaudeBot', role: 'training', vendor: 'Anthropic' },
  { name: 'Google-Extended', role: 'training', vendor: 'Google' },
  { name: 'CCBot', role: 'training', vendor: 'Common Crawl' },
];

const IGNORED_DIRS = new Set([
  '.git',
  'node_modules',
  '.next',
  '.nuxt',
  '.svelte-kit',
  '.vercel',
  '.output',
  'dist',
  'build',
  'out',
  'coverage',
  '.cache',
  '.venv',
]);

/**
 * Parse a standard robots.txt file into agent rule groups.
 * @param {string} raw
 */
function parseRobotsTxt(raw) {
  /** @type {Array<{agents:string[], rules:Array<{type:'allow'|'disallow', path:string}>}>} */
  const groups = [];
  /** @type {{agents:string[], rules:Array<{type:'allow'|'disallow', path:string}>} | null} */
  let current = null;
  let seenRuleInGroup = false;
  /** @type {string[]} */
  const sitemaps = [];

  for (const rawLine of raw.split(/\r?\n/)) {
    const clean = rawLine.replace(/#.*$/, '').trim();
    if (!clean) {
      current = null;
      seenRuleInGroup = false;
      continue;
    }
    const colonIdx = clean.indexOf(':');
    if (colonIdx === -1) continue;
    const key = clean.slice(0, colonIdx).trim().toLowerCase();
    const val = clean.slice(colonIdx + 1).trim();

    if (key === 'sitemap' && val) {
      sitemaps.push(val);
      continue;
    }

    if (key === 'user-agent') {
      if (!current || seenRuleInGroup) {
        current = { agents: [], rules: [] };
        groups.push(current);
        seenRuleInGroup = false;
      }
      current.agents.push(val.toLowerCase());
    } else if ((key === 'allow' || key === 'disallow') && current) {
      seenRuleInGroup = true;
      current.rules.push({ type: key, path: val });
    }
  }

  return { groups, sitemaps };
}

/**
 * Evaluate RFC 9309 longest-match decision for a given User-Agent on root "/".
 * @param {ReturnType<typeof parseRobotsTxt>['groups']} groups
 * @param {string} agentName
 */
function evaluateAgentRootAccess(groups, agentName) {
  const lower = agentName.toLowerCase();
  const exactGroups = groups.filter((g) => g.agents.includes(lower));
  const wildcardGroups = groups.filter((g) => g.agents.includes('*'));
  const matching = exactGroups.length > 0 ? exactGroups : wildcardGroups;
  const source = exactGroups.length > 0 ? 'explicit' : wildcardGroups.length > 0 ? 'wildcard' : 'implicit-allow';

  if (matching.length === 0) {
    return { status: 'ALLOW', source, detail: 'No matching robots.txt group (default allow)' };
  }

  const allRules = matching.flatMap((g) => g.rules);
  // Check root "/" access
  let bestLen = -1;
  /** @type {'allow'|'disallow'} */
  let decision = 'allow';
  /** @type {string[]} */
  const partialDisallows = [];

  for (const r of allRules) {
    if (r.type === 'disallow' && r.path === '') continue; // empty Disallow means allow all
    if (r.type === 'disallow' && r.path !== '/' && r.path.startsWith('/')) {
      partialDisallows.push(r.path);
    }
    if (r.path === '/' || r.path === '/*') {
      const len = 1;
      if (len > bestLen || (len === bestLen && r.type === 'allow')) {
        bestLen = len;
        decision = r.type;
      }
    }
  }

  if (decision === 'disallow') {
    return { status: 'BLOCK', source, detail: 'Blocked at root (Disallow: /)' };
  }
  if (partialDisallows.length > 0) {
    return {
      status: 'PARTIAL',
      source,
      detail: `Root allowed; restricted paths: ${partialDisallows.slice(0, 4).join(', ')}`,
    };
  }
  return { status: 'ALLOW', source, detail: 'Allowed across site' };
}

/**
 * Find candidate static or programmatic files.
 * @param {string} absRoot
 * @param {string[]} candidates
 */
function findFirstExisting(absRoot, candidates) {
  for (const rel of candidates) {
    const full = path.join(absRoot, rel);
    if (existsSync(full) && statSync(full).isFile()) return rel;
  }
  return null;
}

/**
 * Validate llms.txt structure per llmstxt.org conventions.
 * @param {string} raw
 */
function inspectLlmsTxt(raw) {
  const lines = raw.split(/\r?\n/);
  const hasH1 = lines.some((l) => /^#\s+\S+/.test(l));
  const hasBlockquote = lines.some((l) => /^>\s+\S+/.test(l));
  const sections = lines.filter((l) => /^##\s+\S+/.test(l)).length;
  const links = [...raw.matchAll(/\[[^\]]+\]\((https?:\/\/[^)\s]+|\/[^)\s]+)\)/g)].map((m) => m[1]);
  const mdLinks = links.filter((u) => /\.md(?:$|\?|#)/i.test(u)).length;
  /** @type {string[]} */
  const warnings = [];
  if (!hasH1) warnings.push('Missing top-level "# Site Name" H1 heading.');
  if (!hasBlockquote) warnings.push('Missing "> Summary" blockquote right after the H1 heading.');
  if (sections === 0) warnings.push('No "## Section" groupings found.');
  if (links.length === 0) warnings.push('No Markdown links found in llms.txt.');
  return {
    bytes: Buffer.byteLength(raw, 'utf8'),
    hasH1,
    hasBlockquote,
    sections,
    linkCount: links.length,
    markdownLinkCount: mdLinks,
    warnings,
  };
}

/**
 * Sample page/layout files for basic SEO/GEO metadata hygiene.
 * @param {string} absRoot
 */
function inspectSeoMetadata(absRoot) {
  const pageFiles = [];
  /** @param {string} dir */
  function walk(dir) {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      if (e.isSymbolicLink()) continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (IGNORED_DIRS.has(e.name)) continue;
        walk(full);
      } else if (e.isFile()) {
        const rel = path.relative(absRoot, full);
        if (
          /(?:^|\/)(?:layout|page|index|_document)\.(?:tsx|jsx|ts|js|astro|html|svelte|vue)$/i.test(rel) &&
          !/(?:test|spec|fixture)/i.test(rel)
        ) {
          pageFiles.push(rel);
        }
      }
    }
  }
  walk(absRoot);

  let withMetadataOrTitle = 0;
  let withCanonical = 0;
  let withJsonLd = 0;

  for (const rel of pageFiles.slice(0, 120)) {
    try {
      const content = readFileSync(path.join(absRoot, rel), 'utf8');
      if (/<title\b|generateMetadata\b|export\s+const\s+metadata\b|meta\s+name=["']description["']/i.test(content)) {
        withMetadataOrTitle++;
      }
      if (/rel=["']canonical["']|\bcanonical\s*:/i.test(content)) withCanonical++;
      if (/application\/ld\+json|schema\.org/i.test(content)) withJsonLd++;
    } catch {
      // ignore
    }
  }

  return {
    sampledPages: Math.min(pageFiles.length, 120),
    totalCandidatePages: pageFiles.length,
    withMetadataOrTitle,
    withCanonical,
    withJsonLd,
  };
}

function auditAiCrawlers(targetDir) {
  const absRoot = path.resolve(targetDir);
  if (!existsSync(absRoot)) {
    throw new Error(`Target directory does not exist: ${absRoot}`);
  }

  const staticRobots = findFirstExisting(absRoot, [
    'public/robots.txt',
    'static/robots.txt',
    'robots.txt',
    'src/public/robots.txt',
    'apps/web/public/robots.txt',
  ]);
  const dynamicRobots = findFirstExisting(absRoot, [
    'app/robots.ts',
    'app/robots.js',
    'src/app/robots.ts',
    'src/app/robots.js',
    'src/pages/robots.txt.ts',
    'src/pages/robots.txt.js',
  ]);

  const llmsPath = findFirstExisting(absRoot, [
    'public/llms.txt',
    'static/llms.txt',
    'llms.txt',
    'app/llms.txt/route.ts',
    'src/app/llms.txt/route.ts',
    'apps/web/public/llms.txt',
  ]);

  const sitemapPath = findFirstExisting(absRoot, [
    'public/sitemap.xml',
    'static/sitemap.xml',
    'sitemap.xml',
    'app/sitemap.ts',
    'app/sitemap.js',
    'src/app/sitemap.ts',
    'src/app/sitemap.js',
    'src/pages/sitemap.xml.ts',
  ]);

  /** @type {Array<{agent:string, role:string, vendor:string, status:string, source:string, detail:string}>} */
  let agentMatrix = [];
  /** @type {string[]} */
  let robotsSitemaps = [];
  /** @type {Array<{severity:'high'|'medium'|'low'|'info', code:string, message:string, recommendation:string}>} */
  const issues = [];

  if (staticRobots) {
    const raw = readFileSync(path.join(absRoot, staticRobots), 'utf8');
    const parsed = parseRobotsTxt(raw);
    robotsSitemaps = parsed.sitemaps;
    agentMatrix = AI_AGENTS.map((a) => ({
      agent: a.name,
      role: a.role,
      vendor: a.vendor,
      ...evaluateAgentRootAccess(parsed.groups, a.name),
    }));

    const blockedSearch = agentMatrix.filter((a) => a.role !== 'training' && a.status === 'BLOCK');
    if (blockedSearch.length > 0) {
      issues.push({
        severity: 'high',
        code: 'AI_SEARCH_BLOCKED',
        message: `${blockedSearch.length} live AI search/citation fetcher(s) are blocked by ${staticRobots}: ${blockedSearch.map((a) => a.agent).join(', ')}.`,
        recommendation:
          'If you only want to opt out of model training while staying citable in ChatGPT Search, Claude, and Perplexity, allow OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, and PerplexityBot explicitly while blocking only training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot).',
      });
    }
    if (robotsSitemaps.length === 0) {
      issues.push({
        severity: 'low',
        code: 'NO_SITEMAP_DIRECTIVE',
        message: `${staticRobots} has no Sitemap: directive.`,
        recommendation: 'Add "Sitemap: https://<your-domain>/sitemap.xml" at the bottom of robots.txt.',
      });
    }
  } else if (dynamicRobots) {
    const raw = readFileSync(path.join(absRoot, dynamicRobots), 'utf8');
    if (/disallow\s*:\s*['"]\/['"]/i.test(raw) && !/OAI-SearchBot|PerplexityBot|Claude-SearchBot/i.test(raw)) {
      issues.push({
        severity: 'medium',
        code: 'DYNAMIC_ROBOTS_BROAD_DISALLOW',
        message: `Dynamic robots generator (${dynamicRobots}) contains a root disallow rule without explicit search-fetcher exceptions.`,
        recommendation: 'Inspect the generated /robots.txt output to verify live AI search/citation bots are not inadvertently blocked.',
      });
    }
  } else {
    issues.push({
      severity: 'low',
      code: 'NO_ROBOTS_FILE',
      message: 'No robots.txt or dynamic robots route found in repository.',
      recommendation: 'Add a robots.txt declaring explicit crawl rules and a Sitemap: directive.',
    });
  }

  let llmsReport = null;
  if (llmsPath) {
    if (llmsPath.endsWith('.txt')) {
      llmsReport = inspectLlmsTxt(readFileSync(path.join(absRoot, llmsPath), 'utf8'));
      for (const w of llmsReport.warnings) {
        issues.push({
          severity: 'low',
          code: 'LLMS_TXT_FORMAT',
          message: `${llmsPath}: ${w}`,
          recommendation: 'Follow the llmstxt.org outline: # Title, > short summary, ## sections with curated Markdown links.',
        });
      }
    } else {
      llmsReport = { dynamicRoute: llmsPath };
    }
  } else {
    issues.push({
      severity: 'info',
      code: 'NO_LLMS_TXT',
      message: 'No llms.txt file or route found.',
      recommendation: 'Add public/llms.txt linking to your key documentation and product pages in concise Markdown for AI agents.',
    });
  }

  if (!sitemapPath && robotsSitemaps.length === 0) {
    issues.push({
      severity: 'medium',
      code: 'NO_SITEMAP',
      message: 'No static sitemap.xml or dynamic sitemap route detected.',
      recommendation: 'Generate a sitemap.xml covering canonical public routes and reference it from robots.txt.',
    });
  }

  const seo = inspectSeoMetadata(absRoot);
  if (seo.sampledPages > 0 && seo.withCanonical === 0) {
    issues.push({
      severity: 'medium',
      code: 'MISSING_CANONICAL',
      message: `None of the ${seo.sampledPages} sampled page/layout files declare a canonical link or metadata.alternates.canonical.`,
      recommendation: 'Set canonical URLs on public pages to prevent duplicate-URL dilution across search and AI indexes.',
    });
  }
  if (seo.sampledPages > 0 && seo.withJsonLd === 0) {
    issues.push({
      severity: 'info',
      code: 'MISSING_JSON_LD',
      message: `No JSON-LD structured data (application/ld+json) detected across ${seo.sampledPages} sampled page/layout files.`,
      recommendation: 'Add Organization, SoftwareApplication, Article, or FAQPage JSON-LD on key landing and documentation pages.',
    });
  }

  return {
    root: absRoot,
    files: {
      robots: staticRobots || dynamicRobots,
      robotsKind: staticRobots ? 'static' : dynamicRobots ? 'dynamic' : 'missing',
      llmsTxt: llmsPath,
      sitemap: sitemapPath,
    },
    robotsSitemaps,
    agentMatrix,
    llmsReport,
    seo,
    issues,
  };
}

function formatMarkdown(r) {
  const lines = [
    `# AI Crawler & GEO Readiness Audit`,
    ``,
    `- **Repository**: \`${r.root}\``,
    `- **robots.txt**: ${r.files.robots ? `\`${r.files.robots}\` (${r.files.robotsKind})` : 'missing'}`,
    `- **llms.txt**: ${r.files.llmsTxt ? `\`${r.files.llmsTxt}\`` : 'missing'}`,
    `- **Sitemap**: ${r.files.sitemap ? `\`${r.files.sitemap}\`` : r.robotsSitemaps.length ? r.robotsSitemaps.join(', ') : 'missing'}`,
    `- **Sampled page/layout files**: ${r.seo.sampledPages} (title/meta: ${r.seo.withMetadataOrTitle}, canonical: ${r.seo.withCanonical}, JSON-LD: ${r.seo.withJsonLd})`,
    ``,
  ];

  if (r.agentMatrix.length > 0) {
    lines.push('## AI Crawler Policy Matrix (`robots.txt`)', '');
    lines.push('| User-Agent | Role | Vendor | Access | Rule Source | Detail |');
    lines.push('| :--- | :--- | :--- | :---: | :--- | :--- |');
    for (const a of r.agentMatrix) {
      lines.push(`| \`${a.agent}\` | ${a.role} | ${a.vendor} | **${a.status}** | ${a.source} | ${a.detail} |`);
    }
    lines.push('');
  }

  if (r.issues.length > 0) {
    lines.push('## Findings & Recommendations', '');
    lines.push('| Severity | Code | Issue | Recommendation |');
    lines.push('| :--- | :--- | :--- | :--- |');
    for (const i of r.issues) {
      lines.push(
        `| **${i.severity.toUpperCase()}** | \`${i.code}\` | ${i.message.replace(/\|/g, '\\|')} | ${i.recommendation.replace(/\|/g, '\\|')} |`
      );
    }
  } else {
    lines.push('No AI crawler readiness issues detected.');
  }

  return lines.join('\n');
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const targetArg = args.find((a) => !a.startsWith('-')) || '.';

try {
  const report = auditAiCrawlers(targetArg);
  console.log(asJson ? JSON.stringify(report, null, 2) : formatMarkdown(report));
} catch (err) {
  console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
