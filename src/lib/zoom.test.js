import { test } from "node:test";
import assert from "node:assert/strict";
import { clampScale, clampPan, zoomAt, MAX_SCALE } from "./zoom.js";

test("clampScale keeps the scale between 1 and the maximum", () => {
  assert.equal(clampScale(0.5), 1);
  assert.equal(clampScale(2), 2);
  assert.equal(clampScale(10), MAX_SCALE);
  assert.equal(clampScale(NaN), 1);
});

test("clampPan allows no pan at scale 1", () => {
  assert.deepEqual(clampPan(50, -30, 1, 400, 300), { x: 0, y: 0 });
});

test("clampPan limits the pan to half the extra size", () => {
  // 400x300 at 2x adds 400x300, so at most 200 / 150 each way.
  assert.deepEqual(clampPan(500, -500, 2, 400, 300), { x: 200, y: -150 });
  assert.deepEqual(clampPan(20, 10, 2, 400, 300), { x: 20, y: 10 });
});

test("zoomAt keeps the focus point in place", () => {
  // Zoom 1 -> 2 around a point 50px right of centre.
  const r = zoomAt(1, 0, 0, 2, 50, 0, 400, 300);
  assert.equal(r.scale, 2);
  // The image point under the finger was 50; after zoom it is at pan + 2*50.
  assert.equal(r.x + 2 * 50, 50);
  assert.equal(r.y, 0);
});

test("zoomAt back to 1 recentres the image", () => {
  const r = zoomAt(2, -50, 20, 1, 10, 10, 400, 300);
  assert.deepEqual(r, { scale: 1, x: 0, y: 0 });
});

test("zoomAt clamps the scale and the pan", () => {
  const r = zoomAt(1, 0, 0, 9, 1000, 0, 400, 300);
  assert.equal(r.scale, MAX_SCALE);
  assert.equal(r.x, -400); // (400 * (3 - 1)) / 2 = 400 is the limit
});
