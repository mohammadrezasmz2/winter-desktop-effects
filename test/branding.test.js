import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
test('new display brand preserves legacy upgrade and data identifiers', async () => {
  const pkg = JSON.parse(await read('package.json'));
  assert.equal(pkg.productName, 'Winter Desktop Effects');
  assert.equal(pkg.name, 'wintermas');
  assert.match(await read('ui/index.html'), /<h1>Winter Desktop Effects<\/h1>/);
  const main = await read('main.js');
  assert.ok(main.includes("app.setAppUserModelId('Wintermas')"));
  assert.ok(main.includes("join(app.getPath('appData'), 'Wintermas')"));
  assert.ok(main.includes("app.setPath('userData', legacyData)"));
  assert.ok((await read('scripts/package.js')).includes("executableName: 'Wintermas'"));
});
