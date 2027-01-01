import { useEffect, useRef } from "react";

import { startDitherLoop } from "./dither-loop";

/** Size of one square on screen. All other sizes here are in squares. */
const PIXEL_SIZE = 4;
/** Between dots in a row. Every other row is shifted by half of it. */
const SPACING = 24;
/** Radius at which the dots of a layer cover everything. */
const FULL_RADIUS = 13;

/**
 * Layers of dots on top of each other, as red, green and blue. The dots of
 * each layer grow from `start` to `end`, which are shares of the height.
 */
const layers = [
  { color: toPixel(0xf7, 0x94, 0x3a), start: -0.25, end: 0.8 },
  { color: toPixel(0xf0, 0x5a, 0x28), start: 0.38, end: 0.88 },
  { color: toPixel(0xbe, 0x1e, 0x2d), start: 0.58, end: 0.92 },
  { color: toPixel(0x2a, 0x0b, 0x09), start: 0.7, end: 0.95 },
];

/** A color as one number, the way image data stores it. */
function toPixel(red: number, green: number, blue: number) {
  return new Uint32Array(new Uint8Array([red, green, blue, 255]).buffer)[0];
}

/** Moves the dots of a column up and down, as a share of the height. */
function ripple(x: number, seconds: number) {
  return (
    Math.sin(x * 6 - seconds * 0.5) * 0.03 +
    Math.sin(x * 13 + seconds * 0.35) * 0.02
  );
}

/** For each row of a dot, how far it reaches to both sides of its middle. */
function dotRows(radius: number) {
  return Array.from({ length: radius * 2 }, (_, row) => {
    const y = row + 0.5 - radius;
    return Math.round(Math.sqrt(Math.max(0, (radius + 0.2) ** 2 - y ** 2)));
  });
}

const dots = Array.from({ length: FULL_RADIUS + 1 }, (_, radius) =>
  dotRows(radius),
);

function createHalftone(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
) {
  const columns = Math.ceil(width / SPACING) + 2;
  const rows = Math.ceil(height / (SPACING / 2)) + 2;
  // From the middle, so both sides look the same.
  const firstLeft = Math.round(width / 2) - Math.floor(columns / 2) * SPACING;
  const image = context.createImageData(width, height);
  // The same data, with one number for each pixel.
  const pixels = new Uint32Array(image.data.buffer);
  const radii = new Int8Array(layers.length * rows * columns);

  /** Updates the size of each dot. Returns whether any has changed. */
  function grow(seconds: number) {
    let hasChanged = false;
    let index = 0;
    for (const { start, end } of layers) {
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const x = firstLeft + (column + (row % 2) / 2) * SPACING;
          const y = row * (SPACING / 2);
          const depth = y / height + ripple(x / width, seconds);
          const growth = Math.min(1, (depth - start) / (end - start));
          const radius = Math.max(0, Math.round(growth * FULL_RADIUS));
          if (radii[index] !== radius) hasChanged = true;
          radii[index++] = radius;
        }
      }
    }
    return hasChanged;
  }

  function drawDot(x: number, y: number, radius: number, color: number) {
    dots[radius].forEach((reach, row) => {
      const top = y + row - radius;
      if (top < 0 || top >= height) return;
      const left = Math.max(0, x - reach);
      const right = Math.min(width, x + reach);
      if (left < right) {
        pixels.fill(color, top * width + left, top * width + right);
      }
    });
  }

  return (seconds: number) => {
    // The dots grow in whole squares, so sometimes nothing has changed.
    if (!grow(seconds)) return;

    pixels.fill(0);
    let index = 0;
    for (const { color } of layers) {
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const radius = radii[index++];
          if (radius === 0) continue;
          const x = firstLeft + column * SPACING + (row % 2) * (SPACING / 2);
          drawDot(x, row * (SPACING / 2), radius, color);
        }
      }
    }
    context.putImageData(image, 0, 0);
  };
}

/**
 * Polka dots that grow toward the bottom, until they turn into the dark
 * background of the section below. Fills its parent.
 */
export function Halftone() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return startDitherLoop(canvas, createHalftone, [], PIXEL_SIZE);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-20 overflow-clip bg-[#faae40]"
    >
      <canvas
        ref={canvasRef}
        className="max-w-none [image-rendering:pixelated]"
      />
    </div>
  );
}
