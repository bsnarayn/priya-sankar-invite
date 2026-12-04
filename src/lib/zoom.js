// Pure maths for zooming a photo in the album lightbox.
//
// The image is drawn with `translate(panX, panY) scale(scale)` around its own
// centre. A point p (relative to the image centre, unscaled) lands on screen at
// pan + scale * p.

export const MIN_SCALE = 1;
export const MAX_SCALE = 3;

/** Keeps a scale inside [MIN_SCALE, MAX_SCALE]. */
export function clampScale(scale) {
  if (!Number.isFinite(scale)) return MIN_SCALE;
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
}

/**
 * Limits the pan so the zoomed image never slides away from the edges of its
 * own box: at most half of the extra width/height the zoom adds.
 * @returns {{x: number, y: number}}
 */
export function clampPan(panX, panY, scale, width, height) {
  const maxX = Math.max(0, (width * (scale - 1)) / 2);
  const maxY = Math.max(0, (height * (scale - 1)) / 2);
  // `+ 0` turns a -0 into 0.
  return {
    x: Math.min(maxX, Math.max(-maxX, panX)) + 0,
    y: Math.min(maxY, Math.max(-maxY, panY)) + 0,
  };
}

/**
 * Zooms from (oldScale, pan) to newScale so the screen point (fx, fy), given
 * relative to the image centre, stays under the finger or cursor.
 * @returns {{scale: number, x: number, y: number}}
 */
export function zoomAt(oldScale, panX, panY, newScale, fx, fy, width, height) {
  const scale = clampScale(newScale);
  const ratio = scale / oldScale;
  const pan = clampPan(fx - (fx - panX) * ratio, fy - (fy - panY) * ratio, scale, width, height);
  return { scale, x: pan.x, y: pan.y };
}
