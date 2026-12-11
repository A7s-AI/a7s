import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const locales = ['zh-Hant', 'id', 'vi', 'th', 'hi'];
// CLDR v48 region 142, plus RU. Include HK, MO and TW as separate data keys.
const regions = 'AE AF AM AZ BD BH BN BT CN CY GE HK ID IL IN IQ IR JO JP KG KH KP KR KW KZ LA LB LK MM MN MO MV MY NP OM PH PK PS QA RU SA SG SY TH TJ TL TM TR TW UZ VN YE'.split(' ').sort();

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}
// Preserve destinations even in natural-language prompts, where Markdown/inline-code
// validation alone cannot detect a translated query parameter or method name.
function urls(text) {
  return [...text.matchAll(/https?:\/\/[^\s"'`<>()[\]，。；）（]+/g)]
    .map(match => match[0].replace(/[.,;:]+$/, ''));
}
function canonicalUrl(value) {
  return value.replace(/\/(?:zh|zh-Hant|id|vi|th|hi)\/(docs|dashboard|share)(?=[/#.?]|$)/g, '/$1');
}
const files = walk('docs');
const base = files.filter(path => /\/[^/.]+\.md$/.test(path)).sort();
for (const locale of locales) {
  const suffix = `.${locale}.md`;
  const pages = files.filter(path => path.endsWith(suffix))
    .map(path => path.slice(0, -suffix.length) + '.md').sort();
  assert.deepEqual(pages, base, `Document topics differ for ${locale}`);

  for (const original of base) {
    const sourcePath = locale === 'zh-Hant'
      ? original.replace(/\.md$/, '.zh.md') : original;
    const targetPath = original.replace(/\.md$/, suffix);
    const source = readFileSync(sourcePath, 'utf8').split('\n');
    const target = readFileSync(targetPath, 'utf8').split('\n');
    assert.equal(target.length, source.length, `${targetPath}: outline changed`);
    let fence = null;
    const normalize = value => locale === 'zh-Hant'
      ? value.replaceAll('/zh/', '/zh-Hant/')
      : value.replace(/https:\/\/a7s\.ai\/(docs(?=[/#.?\s]|$)|dashboard\/|share\/)/g, `https://a7s.ai/${locale}/$1`);
    for (let i = 0; i < source.length; i++) {
      const before = source[i];
      const after = target[i];
      assert.ok(!/[⟦⟧]|<start_of_turn>|<end_of_turn>/.test(after), `${targetPath}:${i + 1}: unresolved token`);
      if (before.trimStart().startsWith('```')) {
        assert.equal(after, before, `${targetPath}:${i + 1}: code fence changed`);
        fence = fence === null ? before.trim().slice(3) : null;
        continue;
      }
      if (fence !== null && !['text', 'markdown'].includes(fence)) {
        assert.equal(after, before, `${targetPath}:${i + 1}: executable example changed`);
        continue;
      }
      for (const url of urls(before)) {
        assert.ok(urls(after).some(candidate => canonicalUrl(candidate) === canonicalUrl(url)),
          `${targetPath}:${i + 1}: missing URL ${url}`);
      }
      const linkCount = line => [...line.matchAll(/\]\([^\s]+\)/g)].length;
      assert.ok(linkCount(after) >= linkCount(before), `${targetPath}:${i + 1}: broken Markdown link`);
      for (const match of before.matchAll(/\b[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*|\?\.)+\s*\(/g)) {
        assert.ok(after.includes(match[0]), `${targetPath}:${i + 1}: missing method ${match[0]}`);
      }
      for (const match of before.matchAll(/`([^`\n]+)`/g)) {
        assert.ok(after.includes(normalize(match[1])), `${targetPath}:${i + 1}: missing inline code ${match[1]}`);
      }
      for (const match of before.matchAll(/<script\b[^\n]*?<\/script>/g)) {
        assert.ok(after.includes(match[0]), `${targetPath}:${i + 1}: embedded script changed`);
      }
    }
  }
  // GitHub-style heading slugs retain Unicode letters, marks and numbers.
  const headingSlug = text => text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_ -]/gu, '').replaceAll(' ', '-');
  const headings = path => {
    let fence = false;
    return new Set(readFileSync(path, 'utf8').split('\n').flatMap(line => {
      if (line.trimStart().startsWith('```')) { fence = !fence; return []; }
      const match = !fence && line.match(/^#{1,6} +(.+)$/);
      return match ? [headingSlug(match[1])] : [];
    }));
  };
  const targets = new Map(pages.map(path => {
    const translated = path.replace(/\.md$/, suffix);
    return [translated, headings(translated)];
  }));
  for (const [path] of targets) {
    for (const match of readFileSync(path, 'utf8').matchAll(/\]\(([^\s)]*)#([^\s)]+)\)/g)) {
      const [, destination, fragment] = match;
      let target = path;
      if (destination) {
        const local = destination.match(new RegExp(`^(?:https://a7s\\.ai)?/${locale}/docs(?:/(.*))?$`));
        if (!local) continue;
        target = `docs/${local[1] || 'index'}${suffix}`;
      }
      assert.ok(targets.get(target)?.has(decodeURIComponent(fragment)), `${path}: missing heading anchor ${fragment}`);
    }
  }
  const labels = JSON.parse(readFileSync(`i18n/asia/${locale}.json`, 'utf8'));
  assert.deepEqual(Object.keys(labels).sort(), regions, `Map keys differ for ${locale}`);
  for (const code of regions) {
    assert.equal(typeof labels[code], 'string');
    assert.ok(labels[code].trim() && labels[code] !== code, `${locale}: missing ${code} label`);
  }
}
console.log(`${locales.length} locales each cover ${base.length} documents and ${regions.length} map labels.`);
