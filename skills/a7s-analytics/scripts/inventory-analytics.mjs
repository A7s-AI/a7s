#!/usr/bin/env node
// @ts-check
/**
 * Read-only legacy web analytics inventory & dual-track migration planner.
 * Zero external dependencies. Scans a repository to locate existing analytics SDKs,
 * script tags, npm packages, env vars, and custom event call sites, classifying each
 * event as interactive vs. passive to prevent bounce-rate drift during migration.
 *
 * Usage:
 *   node inventory-analytics.mjs [repo-path] [--json]
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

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
  '.turbo',
  '.cache',
  '.venv',
]);

const CODE_EXTS = new Set([
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.ts',
  '.tsx',
  '.html',
  '.htm',
  '.astro',
  '.vue',
  '.svelte',
  '.njk',
  '.ejs',
  '.erb',
  '.php',
]);

const MAX_BYTES = 512 * 1024;

const PROVIDERS = [
  {
    id: 'ga4',
    name: 'Google Analytics 4 / GTM',
    packages: ['@next/third-parties', 'react-ga4', 'vue-gtag', 'gtag'],
    scriptRegex: /googletagmanager\.com\/(?:gtag|gtm)\.js|gtag\(\s*['"]config['"]/i,
    eventRegex: /\bgtag\s*\(\s*['"]event['"]\s*,\s*['"`]([^'"`]+)['"`]/g,
    importPath: 'Site Settings -> #ga4-import (1-click Google OAuth or CSV)',
  },
  {
    id: 'plausible',
    name: 'Plausible Analytics',
    packages: ['next-plausible', 'plausible-tracker'],
    scriptRegex: /plausible\.io\/js\/|next-plausible|plausible-tracker/i,
    eventRegex: /\bplausible\s*\(\s*['"`]([^'"`]+)['"`]|plausible-event-name=([A-Za-z0-9_+.-]+)/g,
    importPath: 'Site Settings -> #import-history (upload full .zip export directly)',
  },
  {
    id: 'umami',
    name: 'Umami',
    packages: ['@umami/node'],
    scriptRegex: /umami\.is\/script\.js|data-website-id\s*=/i,
    eventRegex: /\bumami\.track\s*\(\s*['"`]([^'"`]+)['"`]|data-umami-event=["']([^"']+)["']/g,
    importPath: 'Site Settings -> #import-history (upload raw website_event CSV or summary CSV)',
  },
  {
    id: 'fathom',
    name: 'Fathom Analytics',
    packages: ['fathom-client'],
    scriptRegex: /cdn\.usefathom\.com\/script\.js|fathom-client/i,
    eventRegex: /\b(?:fathom\.trackEvent|trackEvent)\s*\(\s*['"`]([^'"`]+)['"`]/g,
    importPath: 'Site Settings -> #import-history (CSV upload)',
  },
  {
    id: 'simple-analytics',
    name: 'Simple Analytics',
    packages: [],
    scriptRegex: /scripts\.simpleanalyticscdn\.com/i,
    eventRegex: /\bsa_event\s*\(\s*['"`]([^'"`]+)['"`]/g,
    importPath: 'Site Settings -> #import-history (CSV upload)',
  },
  {
    id: 'matomo',
    name: 'Matomo (Piwik)',
    packages: ['@datapunt/matomo-tracker-react', 'vue-matomo'],
    scriptRegex: /matomo\.js|piwik\.js|_paq\.push/i,
    eventRegex: /_paq\.push\s*\(\s*\[\s*['"]trackEvent['"]\s*,\s*['"`]([^'"`]+)['"`]/g,
    importPath: 'Site Settings -> #import-history (comma or semicolon CSV upload)',
  },
  {
    id: 'posthog',
    name: 'PostHog',
    packages: ['posthog-js', 'posthog-node'],
    scriptRegex: /posthog\.init|posthog-js|us\.i\.posthog\.com|eu\.i\.posthog\.com/i,
    eventRegex: /\bposthog\.capture\s*\(\s*['"`]([^'"`]+)['"`]/g,
    importPath: 'Dual-track verification (product events stay in PostHog if needed)',
  },
  {
    id: 'vercel-analytics',
    name: 'Vercel Web Analytics',
    packages: ['@vercel/analytics'],
    scriptRegex: /@vercel\/analytics|\/_vercel\/insights\/script\.js/i,
    eventRegex: /\btrack\s*\(\s*['"`]([^'"`]+)['"`]/g,
    importPath: 'Dual-track verification',
  },
  {
    id: 'cloudflare-web-analytics',
    name: 'Cloudflare Web Analytics',
    packages: [],
    scriptRegex: /static\.cloudflareinsights\.com\/beacon\.min\.js/i,
    eventRegex: null,
    importPath: 'Connect Cloudflare integration under Integrations for permanent edge + AI crawler archive',
  },
  {
    id: 'baidu-tongji',
    name: 'Baidu Tongji',
    packages: [],
    scriptRegex: /hm\.baidu\.com\/hm\.js/i,
    eventRegex: /_hmt\.push\s*\(\s*\[\s*['"]_trackEvent['"]\s*,\s*['"`]([^'"`]+)['"`]/g,
    importPath: 'Site Settings -> #import-history (CSV upload)',
  },
  {
    id: 'a7s',
    name: 'A7s Analytics',
    packages: [],
    scriptRegex: /\/js\/a7s(?:-quality)?(?:-privacy)?\.js/i,
    eventRegex: /\ba7s\s*\(\s*['"`]([^'"`]+)['"`]/g,
    importPath: 'Already installed',
  },
];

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

/** @param {string} eventName */
function isPassiveEventName(eventName) {
  const tokens = eventName
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return tokens.some((t) => PASSIVE_TOKENS.has(t));
}

function lineNumberAt(text, idx) {
  let n = 1;
  for (let i = 0; i < idx; i++) if (text.charCodeAt(i) === 10) n++;
  return n;
}

function walkFiles(absRoot) {
  const out = [];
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
        const ext = path.extname(e.name).toLowerCase();
        if (CODE_EXTS.has(ext) || e.name === 'package.json') {
          try {
            const st = statSync(full);
            if (st.size > 0 && st.size <= MAX_BYTES) out.push(full);
          } catch {
            // skip
          }
        }
      }
    }
  }
  walk(absRoot);
  return out;
}

function buildInventory(targetDir) {
  const absRoot = path.resolve(targetDir);
  if (!existsSync(absRoot)) {
    throw new Error(`Target directory does not exist: ${absRoot}`);
  }

  const files = walkFiles(absRoot);
  /** @type {Record<string, {name:string, importPath:string, packages:string[], mounts:Array<{file:string,line:number}>, events:Array<{file:string,line:number,event:string,classification:'interactive'|'passive-skip'|'reserved'}>}>} */
  const found = {};

  const ensureProvider = (p) => {
    found[p.id] ||= {
      name: p.name,
      importPath: p.importPath,
      packages: [],
      mounts: [],
      events: [],
    };
    return found[p.id];
  };

  for (const full of files) {
    const rel = path.relative(absRoot, full);
    if (/(?:^|\/)(?:__tests__|tests?|fixtures?|mocks?)\//i.test(rel) || /\.(?:test|spec)\.[cm]?[jt]sx?$/i.test(rel)) {
      continue;
    }
    let content;
    try {
      content = readFileSync(full, 'utf8');
    } catch {
      continue;
    }

    if (path.basename(full) === 'package.json') {
      try {
        const pkg = JSON.parse(content);
        const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
        for (const p of PROVIDERS) {
          for (const depName of p.packages) {
            if (depName in deps) {
              const entry = ensureProvider(p);
              if (!entry.packages.includes(depName)) entry.packages.push(depName);
            }
          }
        }
      } catch {
        // ignore invalid json
      }
      continue;
    }

    for (const p of PROVIDERS) {
      const m = content.match(p.scriptRegex);
      if (m) {
        const entry = ensureProvider(p);
        entry.mounts.push({ file: rel, line: lineNumberAt(content, m.index ?? 0) });
      }
      if (p.eventRegex) {
        // Only scan generic track() for Vercel if the file actually imports @vercel/analytics
        if (p.id === 'vercel-analytics' && !/@vercel\/analytics/.test(content)) continue;
        p.eventRegex.lastIndex = 0;
        let em;
        while ((em = p.eventRegex.exec(content)) !== null) {
          const eventName = em[1] || em[2] || '';
          if (!eventName) continue;
          const entry = ensureProvider(p);
          let classification = 'interactive';
          if (p.id === 'a7s' && ['visitor', 'revenue', 'pageview'].includes(eventName)) {
            classification = 'reserved';
          } else if (isPassiveEventName(eventName)) {
            classification = 'passive-skip';
          }
          entry.events.push({
            file: rel,
            line: lineNumberAt(content, em.index),
            event: eventName,
            classification,
          });
        }
      }
    }
  }

  return {
    root: absRoot,
    scannedFiles: files.length,
    providers: found,
  };
}

function formatMarkdown(inv) {
  const keys = Object.keys(inv.providers);
  const lines = [
    `# Analytics Migration Inventory`,
    ``,
    `- **Repository**: \`${inv.root}\``,
    `- **Files scanned**: ${inv.scannedFiles}`,
    `- **Providers detected**: ${keys.length ? keys.map((k) => inv.providers[k].name).join(', ') : 'none'}`,
    ``,
  ];

  if (keys.length === 0) {
    lines.push('No existing analytics scripts or packages were detected.');
    return lines.join('\n');
  }

  for (const k of keys) {
    const p = inv.providers[k];
    lines.push(`## ${p.name} (\`${k}\`)`, '');
    if (p.packages.length) lines.push(`- **NPM packages**: ${p.packages.map((x) => `\`${x}\``).join(', ')}`);
    if (p.mounts.length) {
      lines.push(`- **Script / SDK locations**: ${p.mounts.map((m) => `\`${m.file}:${m.line}\``).join(', ')}`);
    }
    lines.push(`- **Historical import path**: ${p.importPath}`);
    if (p.events.length) {
      lines.push('', '| Event Name | Location | Migration Action |');
      lines.push('| :--- | :--- | :--- |');
      for (const e of p.events) {
        let action;
        if (k === 'a7s') {
          action =
            e.classification === 'passive-skip'
              ? 'Review: passive event in A7s — consider removing to avoid distorting bounce rate'
              : e.classification === 'reserved'
                ? 'Built-in A7s call'
                : 'Already tracked in A7s';
        } else {
          action =
            e.classification === 'passive-skip'
              ? 'Skip mirroring (passive impression — would distort bounce rate)'
              : e.classification === 'reserved'
                ? 'Built-in A7s call'
                : `Mirror interactively -> \`window.a7s?.('${e.event}', props)\``;
        }
        lines.push(`| \`${e.event}\` | \`${e.file}:${e.line}\` | ${action} |`);
      }
    }
    lines.push('');
  }
  return lines.join('\n');
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const targetArg = args.find((a) => !a.startsWith('-')) || '.';

try {
  const inv = buildInventory(targetArg);
  console.log(asJson ? JSON.stringify(inv, null, 2) : formatMarkdown(inv));
} catch (err) {
  console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
