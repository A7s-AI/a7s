#!/usr/bin/env node
// @ts-check
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

/**
 * Zero-dependency validator for A7s public documentation (`docs/` and `docs/media/`).
 *
 * Verifies:
 * 1. Every `.md` file has valid YAML frontmatter with non-empty `title` and `description`.
 * 2. Filenames use supported locales (`en` base without suffix, or a suffix in ALLOWED_LOCALES).
 * 3. No dangerous HTML tags (`<script>`, `<iframe>`, `<object>`, `<embed>`, `<form>`, `<style>`, `<meta>`, `<base>`),
 *    inline event handlers (`onload=`, `onerror=`, `onclick=`, ...), or `javascript:` / `data:text/html` URIs exist.
 * 4. Every file inside `docs/media/` uses an allowed image or video extension, is <= 50 MB,
 *    and `.svg` files contain no scripts or event handlers.
 * 5. Every relative media reference (`./media/...`, `../media/...`, `/docs/media/...`) resolves to an existing file.
 */

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const MEDIA_DIR = path.join(DOCS_DIR, 'media');

const ALLOWED_LOCALES = new Set(['zh', 'de', 'es', 'pt', 'fr', 'ja', 'ko', 'zh-Hant', 'id', 'vi', 'th', 'hi']);
const ALLOWED_MEDIA_EXTS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.svg',
  '.avif',
  '.mp4',
  '.webm',
]);
const MAX_MEDIA_BYTES = 50 * 1024 * 1024; // 50 MB

const FORBIDDEN_HTML_TAG =
  /<\s*\/?\s*(?:script|iframe|object|embed|form|style|link|meta|base|applet)\b/i;
const FORBIDDEN_EVENT_ATTR = /<[^>]+\s+on[a-z]{2,}\s*=/i;
const FORBIDDEN_URI =
  /(?:\(\s*|["'=]\s*)(?:(?:javascript|vbscript)\s*:|data\s*:\s*text\/html)/i;

/** @type {string[]} */
const errors = [];

/**
 * Strip fenced code blocks and inline code spans before scanning prose/HTML for dangerous tags.
 * @param {string} markdown
 */
function stripCodeBlocks(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/~~~[\s\S]*?~~~/g, '')
    .replace(/`[^`\n]+`/g, '');
}

/**
 * @param {string} dir
 * @param {string} [prefix]
 * @returns {string[]}
 */
function listFiles(dir, prefix = '') {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const rel = `${prefix}${entry.name}`;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(full, `${rel}/`);
    return [rel];
  });
}

/**
 * Parse simple YAML frontmatter.
 * @param {string} raw
 */
function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return null;
  /** @type {Record<string, string>} */
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.+)$/);
    if (kv) {
      fields[kv[1]] = kv[2].trim().replace(/^['"]|['"]$/g, '');
    }
  }
  return { fields, body: match[2] };
}

if (!existsSync(DOCS_DIR)) {
  console.error('Missing docs/ directory');
  process.exit(1);
}

// 1. Validate media files
const mediaFiles = listFiles(MEDIA_DIR);
for (const rel of mediaFiles) {
  if (rel === '.gitkeep') continue;
  const ext = path.extname(rel).toLowerCase();
  const full = path.join(MEDIA_DIR, rel);
  if (!ALLOWED_MEDIA_EXTS.has(ext)) {
    errors.push(
      `docs/media/${rel}: unsupported media extension "${ext}" (allowed: ${[...ALLOWED_MEDIA_EXTS].join(', ')})`
    );
    continue;
  }
  const size = statSync(full).size;
  if (size <= 0) {
    errors.push(`docs/media/${rel}: empty file`);
  } else if (size > MAX_MEDIA_BYTES) {
    errors.push(
      `docs/media/${rel}: ${(size / (1024 * 1024)).toFixed(1)} MB exceeds 50 MB limit`
    );
  }
  if (ext === '.svg') {
    const svg = readFileSync(full, 'utf8');
    if (
      FORBIDDEN_HTML_TAG.test(svg) ||
      FORBIDDEN_EVENT_ATTR.test(svg) ||
      FORBIDDEN_URI.test(svg) ||
      /<\s*foreignObject\b/i.test(svg)
    ) {
      errors.push(`docs/media/${rel}: SVG contains forbidden script or active markup`);
    }
  }
}

// 2. Validate Markdown docs
const allDocEntries = listFiles(DOCS_DIR).filter(
  (rel) => !rel.startsWith('media/')
);
const mdFiles = allDocEntries.filter((rel) => rel.endsWith('.md'));
const nonMdOutsideMedia = allDocEntries.filter((rel) => !rel.endsWith('.md'));

for (const stray of nonMdOutsideMedia) {
  errors.push(
    `docs/${stray}: non-Markdown file outside docs/media/ (move images and videos into docs/media/)`
  );
}

if (mdFiles.length === 0) {
  errors.push('docs/: no Markdown files found');
}

const mdFileSet = new Set(mdFiles);
/** @type {Record<string, number>} */
const localeCounts = Object.fromEntries(['en', ...ALLOWED_LOCALES].map(locale => [locale, 0]));

for (const rel of mdFiles) {
  const full = path.join(DOCS_DIR, rel);
  const raw = readFileSync(full, 'utf8');

  // Check locale suffix if present & verify every translation has an English base page
  const dirPart = path.dirname(rel);
  const baseName = path.basename(rel, '.md');
  const dotParts = baseName.split('.');
  let fileLocale = 'en';
  if (dotParts.length > 2) {
    errors.push(`docs/${rel}: unexpected multiple dots in filename`);
  } else if (dotParts.length === 2) {
    if (!ALLOWED_LOCALES.has(dotParts[1])) {
      errors.push(`docs/${rel}: unsupported locale suffix ".${dotParts[1]}.md"`);
    } else {
      fileLocale = dotParts[1];
      const baseSlugFile =
        dirPart === '.' ? `${dotParts[0]}.md` : `${dirPart}/${dotParts[0]}.md`;
      if (!mdFileSet.has(baseSlugFile)) {
        errors.push(
          `docs/${rel}: translated page has no English base file "docs/${baseSlugFile}"`
        );
      }
    }
  }
  if (fileLocale in localeCounts) localeCounts[fileLocale]++;

  const parsed = parseFrontmatter(raw);
  if (!parsed) {
    errors.push(`docs/${rel}: missing YAML frontmatter (--- ... ---)`);
    continue;
  }
  if (!parsed.fields.title) {
    errors.push(`docs/${rel}: missing non-empty "title" in frontmatter`);
  }
  if (!parsed.fields.description) {
    errors.push(`docs/${rel}: missing non-empty "description" in frontmatter`);
  }

  const prose = stripCodeBlocks(parsed.body);
  if (FORBIDDEN_HTML_TAG.test(prose)) {
    errors.push(`docs/${rel}: contains forbidden HTML tag`);
  }
  if (FORBIDDEN_EVENT_ATTR.test(prose)) {
    errors.push(`docs/${rel}: contains forbidden inline event attribute`);
  }
  if (FORBIDDEN_URI.test(prose)) {
    errors.push(`docs/${rel}: contains forbidden javascript:/data: URI`);
  }

  // In translated pages (`zh`, `de`, ...), internal site links `](/...)` must keep
  // the locale prefix (`/${fileLocale}/...`) so readers are not dropped back into English.
  if (fileLocale !== 'en') {
    for (const linkMatch of prose.matchAll(/(?<!!)\]\((\/[^)\s]*)\)/g)) {
      const href = linkMatch[1];
      if (!href.startsWith(`/${fileLocale}/`)) {
        errors.push(
          `docs/${rel}: internal link "${href}" is missing locale prefix "/${fileLocale}/"`
        );
      }
    }
  }

  // Verify media references resolve to existing files in docs/media/
  const docDir = path.dirname(full);
  const mediaRefPatterns = [
    /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g,
    /\b(?:src|poster)\s*=\s*["']([^"']+)["']/gi,
  ];
  for (const pattern of mediaRefPatterns) {
    for (const match of prose.matchAll(pattern)) {
      const ref = match[1].split('?')[0].split('#')[0];
      if (/^https?:\/\//i.test(ref)) continue;
      let target = null;
      if (ref.startsWith('/docs/media/')) {
        target = path.join(MEDIA_DIR, ref.slice('/docs/media/'.length));
      } else if (
        ref.startsWith('./media/') ||
        ref.startsWith('../media/') ||
        ref.startsWith('media/')
      ) {
        target = path.resolve(docDir, ref);
      }
      if (target) {
        if (!target.startsWith(`${MEDIA_DIR}${path.sep}`)) {
          errors.push(`docs/${rel}: media path "${ref}" escapes docs/media/`);
        } else if (!existsSync(target)) {
          errors.push(`docs/${rel}: referenced media "${ref}" does not exist`);
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

const localeSummary = Object.entries(localeCounts)
  .map(([loc, count]) => `${loc}:${count}`)
  .join(', ');

console.log(
  `Docs validation passed: ${mdFiles.length} Markdown files (${localeSummary}) and ${mediaFiles.filter((f) => f !== '.gitkeep').length} media asset(s) verified.`
);

// Validate contributed locale coverage and code integrity in the existing CI entry point.
await import('./check-asia-locales.mjs');
