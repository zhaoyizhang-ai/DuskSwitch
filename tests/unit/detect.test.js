const test = require('node:test');
const assert = require('node:assert/strict');
require('../../extension/src/shared/color.js');
require('../../extension/src/content/detect.js');
const { detect: D } = globalThis.ADM;

test('gradient stop averages exclude image URLs', () => {
  assert.equal(D.gradientColor('url("image.png")'), null);
  assert.deepEqual(D.gradientColor('linear-gradient(to left, #000 10%, #fff)'), {r:.5,g:.5,b:.5,a:1});
});

test('canvas follows the root, falls back to the body, and respects a native dark scheme', t => {
  const html = { colorScheme:'dark', backgroundColor:'transparent' };
  const body = { backgroundColor:'transparent' };
  globalThis.document = { documentElement:html, body };
  globalThis.getComputedStyle = el => el;
  t.after(() => { delete globalThis.document; delete globalThis.getComputedStyle; });
  assert.ok(D.canvasColor().r < .1);
  body.backgroundColor = '#fff';
  assert.equal(D.canvasColor().r, 1);
  html.backgroundColor = '#000';
  assert.equal(D.canvasColor().r, 0);
});
