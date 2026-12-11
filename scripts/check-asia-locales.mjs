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
const files = walk('docs');
const base = files.filter(path => /\/[^/.]+\.md$/.test(path)).sort();
for (const locale of locales) {
  const suffix = `.${locale}.md`;
  const pages = files.filter(path => path.endsWith(suffix))
    .map(path => path.slice(0, -suffix.length) + '.md').sort();
  assert.deepEqual(pages, base, `Document topics differ for ${locale}`);
  const labels = JSON.parse(readFileSync(`i18n/asia/${locale}.json`, 'utf8'));
  assert.deepEqual(Object.keys(labels).sort(), regions, `Map keys differ for ${locale}`);
  for (const code of regions) {
    assert.equal(typeof labels[code], 'string');
    assert.ok(labels[code].trim() && labels[code] !== code, `${locale}: missing ${code} label`);
  }
}
console.log(`${locales.length} locales each cover ${base.length} documents and ${regions.length} map labels.`);
