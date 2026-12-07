import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
test('installed smoke test exercises a visible flyout and retains failure diagnostics', async () => {
  const main = await read('main.js');
  const ci = await read('.github/workflows/preview-installer.yml');
  assert.match(main, /if \(process\.argv\.includes\('--smoke-test'\) \|\| !process\.argv\.includes\('--quiet'\)\) showWhenSized = true/);
  assert.match(main, /panelReady = panel\.isVisible\(\) && insideWorkArea/);
  assert.ok(main.includes('await waitForDisabled(true)'));
  assert.ok(main.includes('await waitForDisabled(false)'));
  assert.ok(main.includes('ok: false, phase'));
  assert.ok(main.includes('app.exit(2)'));
  assert.ok(ci.includes('WINTERMAS_SMOKE_RESULT'));
  assert.ok(ci.includes('if ($app.ExitCode -ne 0) { throw'));
  assert.ok(ci.includes("if: always() && github.ref == 'refs/heads/rebrand/winter-desktop-effects'"));
});
