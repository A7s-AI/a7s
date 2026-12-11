import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const source = resolve('.');
const locales = ['zh-Hant', 'id', 'vi', 'th', 'hi'];
function fixture(change = () => {}) {
  const dir = mkdtempSync(join(tmpdir(), 'a7s-locale-test-'));
  try {
    mkdirSync(join(dir, 'docs'));
    mkdirSync(join(dir, 'i18n', 'asia'), { recursive: true });
    const sample = [
      '---', 'title: Sample', 'description: Sample document', '---', '',
      'Use `data-site`.', 'Open https://example.com/hook?events=invoice.paid and call window.a7s?.(name). [Guide](https://example.com/guide)', '```js', 'a7s("signup");', '```', '', '## Sample section', '[Jump](#sample-section)', '',
    ].join('\n');
    for (const locale of ['', 'zh', ...locales]) {
      writeFileSync(join(dir, 'docs', `index${locale ? '.' + locale : ''}.md`), sample);
    }
    for (const locale of locales) {
      copyFileSync(join(source, 'i18n', 'asia', `${locale}.json`), join(dir, 'i18n', 'asia', `${locale}.json`));
    }
    change(dir);
    return spawnSync(process.execPath, [join(source, 'scripts', 'check-asia-locales.mjs')], { cwd: dir, encoding: 'utf8' });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
function editDoc(dir, from, to) {
  const path = join(dir, 'docs', 'index.th.md');
  writeFileSync(path, readFileSync(path, 'utf8').replace(from, to));
}
test('accepts matching docs, executable samples and map coverage', () => {
  assert.equal(fixture().status, 0);
});
test('rejects a missing topic', () => {
  const result = fixture(dir => rmSync(join(dir, 'docs', 'index.vi.md')));
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Document topics differ for vi/);
});
test('rejects a modified inline attribute', () => {
  const result = fixture(dir => editDoc(dir, 'data-site', 'translated-attribute'));
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /missing inline code data-site/);
});
test('rejects a modified executable sample', () => {
  const result = fixture(dir => editDoc(dir, 'a7s("signup");', 'a7s("translated-event");'));
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /executable example changed/);
});
test('rejects an unresolved translation placeholder', () => {
  const result = fixture(dir => editDoc(dir, 'Sample document', 'Sample ⟦0⟧ document'));
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /unresolved token/);
});
test('rejects mismatched map codes', () => {
  const result = fixture(dir => {
    const path = join(dir, 'i18n', 'asia', 'hi.json');
    const map = JSON.parse(readFileSync(path, 'utf8'));
    delete map.JP;
    writeFileSync(path, JSON.stringify(map));
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Map keys differ for hi/);
});

test('rejects translated query parameters in a plain-text prompt', () => {
  const result = fixture(dir => editDoc(dir, 'events=invoice.paid', 'events=translated'));
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /missing URL/);
});
test('rejects a translated method outside inline code', () => {
  const result = fixture(dir => editDoc(dir, 'window.a7s?.(', 'window.translated?.('));
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /missing method/);
});
test('rejects a broken Markdown link with its URL still present', () => {
  const result = fixture(dir => editDoc(dir, '[Guide](', '[Guide('));
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /broken Markdown link/);
});

test('rejects a stale fragment after a heading is translated', () => {
  const result = fixture(dir => editDoc(dir, '## Sample section', '## ส่วนตัวอย่าง'));
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /missing heading anchor/);
});
test('accepts a translated Unicode heading and matching fragment', () => {
  const result = fixture(dir => {
    editDoc(dir, '## Sample section', '## ส่วนตัวอย่าง');
    editDoc(dir, '#sample-section', '#ส่วนตัวอย่าง');
  });
  assert.equal(result.status, 0, result.stderr);
});
