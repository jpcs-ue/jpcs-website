import { noise, squarePath } from "./dither";

/** Usual size of the squares that the content breaks into. */
const PIXEL_SIZE = 4;
/** Part of the change that a square spends as a colored pixel, from 0 to 1. */
const PIXEL_TIME = 0.3;
/** How many squares light up on the way. The others stay empty. */
const PIXEL_DENSITY = 0.6;

/** A clip-path that hides everything. */
export const HIDDEN = "inset(100%)";

/**
 * Splits the area into squares. From left to right, but unevenly, each goes
 * from the old content to a colored pixel to the new content. Returns a
 * clip-path for each of the three.
 */
export function pixelPaths(
  width: number,
  height: number,
  progress: number,
  seed: number,
  pixelSize = PIXEL_SIZE,
) {
  const columns = Math.ceil(width / pixelSize);
  const rows = Math.ceil(height / pixelSize);
  let before = "";
  let after = "";
  let pixels = "";

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const order = (column / columns) * 0.6 + noise(column, row, seed) * 0.4;
      const start = order * (1 - PIXEL_TIME);
      const square = squarePath(
        column * pixelSize,
        row * pixelSize,
        pixelSize,
      );

      if (progress < start) before += square;
      else if (progress >= start + PIXEL_TIME) after += square;
      else if (noise(row, column, seed) < PIXEL_DENSITY) pixels += square;
    }
  }

  const toClipPath = (path: string) => (path ? `path("${path}")` : HIDDEN);
  return {
    before: toClipPath(before),
    after: toClipPath(after),
    pixels: toClipPath(pixels),
  };
}
