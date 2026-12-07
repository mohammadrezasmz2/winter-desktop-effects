import test from 'node:test';
import assert from 'node:assert/strict';
import { flyoutBounds } from '../ui/flyout-bounds.js';
const contains = (area, win) => win.x >= area.x && win.y >= area.y &&
  win.x + win.width <= area.x + area.width && win.y + win.height <= area.y + area.height;
const area = { x: 0, y: 0, width: 1024, height: 728 };
const full = { ...area, height: 768 };
const anchor = { x: 990, y: 750 };
test('reproduces CI full-height window: no margin may overflow the taskbar', () => {
  const native = { x: 674, y: 8, width: 342, height: 728 };
  assert.equal(contains(area, native), false);
  const corrected = flyoutBounds(area, full, anchor, native, 8, false);
  assert.equal(corrected.y, 0);
  assert.equal(corrected.height, 728);
  assert.equal(contains(area, corrected), true);
});
test('requested 735px flyout fits small work area with normal margin', () => {
  const bounds = flyoutBounds(area, full, anchor, { width: 342, height: 735 });
  assert.equal(bounds.height, 712);
  assert.equal(contains(area, bounds), true);
});
test('large display retains ordinary tray placement', () => {
  const desktop = { x: 0, y: 0, width: 1920, height: 1040 };
  const bounds = flyoutBounds(desktop, { ...desktop, height: 1080 }, { x: 1880, y: 1060 }, { width: 342, height: 735 });
  assert.equal(bounds.height, 735);
  assert.equal(contains(desktop, bounds), true);
});
test('top and left taskbars and negative-coordinate monitors stay within work area', () => {
  const screens = [
    [{ x: -1280, y: 40, width: 1280, height: 680 }, { x: -1280, y: 0, width: 1280, height: 720 }],
    [{ x: 40, y: 0, width: 984, height: 768 }, { x: 0, y: 0, width: 1024, height: 768 }],
  ];
  for (const [work, display] of screens) {
    const bounds = flyoutBounds(work, display, { x: display.x + 10, y: display.y + 10 }, { width: 342, height: 735 });
    assert.equal(contains(work, bounds), true);
  }
});
