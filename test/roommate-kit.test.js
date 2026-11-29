import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const FREEBIES = path.join(ROOT, 'freebies');
const WORKSHEETS = ['bill-split', 'chore-chart', 'house-rules', 'move-out-checklist'];

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

test('all worksheet HTML files exist', () => {
  for (const name of WORKSHEETS) {
    assert.ok(exists(`freebies/${name}.html`), `missing freebies/${name}.html`);
  }
});

test('all worksheet Markdown files exist', () => {
  for (const name of WORKSHEETS) {
    assert.ok(exists(`freebies/${name}.md`), `missing freebies/${name}.md`);
  }
});

test('README and LICENSE exist', () => {
  assert.ok(exists('README.md'), 'missing README.md');
  assert.ok(exists('LICENSE'), 'missing LICENSE');
  assert.ok(exists('package.json'), 'missing package.json');
});

test('each HTML is valid markup with title and credit', () => {
  for (const name of WORKSHEETS) {
    const html = read(`freebies/${name}.html`);
    assert.ok(/<html[^>]*>/i.test(html), `${name}.html missing <html>`);
    assert.ok(/<title[^>]*>[\s\S]*<\/title>/i.test(html), `${name}.html missing <title>`);
    assert.ok(/Asdale Dynamics, LLC/.test(html), `${name}.html missing Asdale Dynamics credit`);
    assert.ok(/Copyright \(c\) 2026 Asdale Dynamics, LLC/.test(html), `${name}.html missing copyright line`);
    assert.ok(/<input|<textarea|type="checkbox"/i.test(html), `${name}.html missing fillable fields`);
    assert.ok(/signature/i.test(html), `${name}.html missing signature section`);
    assert.ok(/<table|<ul/i.test(html), `${name}.html missing structured content`);
    assert.ok(/@media\s+print/i.test(html), `${name}.html missing print styles`);
    assert.ok(/<h2[^>]*>Household<\/h2>/i.test(html), `${name}.html missing Household section`);
  }
});

test('no placeholder, TODO, or stub content anywhere', () => {
  const files = [
    ...WORKSHEETS.map((n) => `freebies/${n}.html`),
    ...WORKSHEETS.map((n) => `freebies/${n}.md`),
    'README.md',
  ];
  const bad = /TODO|FIXME|STUB|XXX|TBD|Lorem ipsum/gi;
  for (const file of files) {
    let content = read(file);
    if (file.endsWith('.html')) {
      content = content.replace(/placeholder="[^"]*"/g, '');
    }
    assert.ok(!bad.test(content), `${file} contains placeholder/stub text`);
    if (file.endsWith('.html')) {
      assert.ok(!/\bPLACEHOLDER\b/i.test(content), `${file} contains PLACEHOLDER marker`);
    }
  }
});

test('LICENSE has exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(
    license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE missing exact copyright line'
  );
  assert.ok(/MIT License/.test(license), 'LICENSE missing MIT header');
  assert.ok(/AS IS/.test(license), 'LICENSE missing standard MIT body');
});

test('README has Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^#+\s*Usage\b/m.test(readme), 'README missing Usage section');
  assert.ok(/```/.test(readme), 'README missing code block with copy-paste commands');
  assert.ok(/open freebies\/bill-split\.html/.test(readme), 'README missing copy-paste open command');
  assert.ok(/npm test/.test(readme), 'README missing npm test command');
  assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README missing Asdale Dynamics credit');
});

test('README local links resolve to existing files', () => {
  const readme = read('README.md');
  const links = [...readme.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
  const localLinks = links.filter((l) => !l.startsWith('http') && !l.startsWith('#'));
  for (const link of localLinks) {
    const target = path.join(ROOT, link);
    assert.ok(fs.existsSync(target), `README link resolves to missing file: ${link}`);
  }
});

test('package.json test script runs offline', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.ok(/node --test/.test(pkg.scripts.test), 'package.json test script should use node --test');
});
