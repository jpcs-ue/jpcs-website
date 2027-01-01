import { useEffect, useRef } from "react";

import {
  type Box,
  CELL_SIZE,
  ditherColors,
  ditherThreshold,
  firstColumnLeft,
  layoutBox,
  noise,
  squareSize,
} from "./dither";
import { startDitherLoop } from "./dither-loop";

/** Opacity at the crest, and how deep into the wave it turns solid (0 to 1). */
const CREST_OPACITY = 0.08;
const SOLID_DEPTH = 0.9;
/** Opacity changes in steps, so squares are not repainted on every frame. */
const OPACITY_STEPS = 20;

const palette = [ditherColors.light, ditherColors.medium, ditherColors.dark];
const LIGHT = 0;
const MEDIUM = 1;
const DARK = 2;

/** A "slope" rises to the right. A "valley" is low in the middle. */
type Shape = "slope" | "valley";

/**
 * Lowest and highest point of each wave. Narrow screens have text across the
 * full width, so there it stays lower at the sides.
 */
const levels = {
  slope: { narrow: [0.17, 0.32], wide: [0.22, 0.82] },
  // The middle passes behind the top of the card in the footer.
  valley: { narrow: [0.5, 0.6], wide: [0.42, 0.85] },
};

/** Height of the wave at `x`, both as a share of the canvas from 0 to 1. */
function waveHeight(
  shape: Shape,
  x: number,
  seconds: number,
  isNarrow: boolean,
) {
  const [start, peak] = levels[shape][isNarrow ? "narrow" : "wide"];
  const rise = shape === "slope" ? x ** 2 : Math.abs(x * 2 - 1) ** 2.5;
  const slope = start + (peak - start) * rise;
  const ripple =
    Math.sin(x * 7 - seconds * 0.7) * 0.6 +
    Math.sin(x * 15 + seconds * 0.45) * 0.4;

  return slope * (1 + ripple * 0.2);
}

/** Whether a cell can hold a stray pixel: many at the sides, few elsewhere. */
function hasStrayPixel(column: number, row: number, x: number, width: number) {
  const distanceToSide = Math.min(x, width - x);
  // Slow bands make the pixels gather in clumps instead of an even strip.
  const clump = 0.55 + 0.45 * Math.sin(row * 0.35 + (x < width / 2 ? 0 : 2));
  const reach = Math.min(110, width * 0.12);
  const chance = 0.012 + 0.5 * clump * Math.exp(-distanceToSide / reach);

  return noise(column, row, 1) <= chance;
}

/** Packs what a cell shows into one number, so changes are easy to spot. */
function encode(color: number, size: number, opacity: number) {
  const step = Math.ceil(Math.min(1, opacity) * OPACITY_STEPS);
  return step * 256 + color * 64 + size;
}

/** Prepares everything that only depends on size, and returns a painter. */
function createWave(
  shape: Shape,
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  clearBoxes: Box[],
) {
  const firstLeft = firstColumnLeft(width);
  const columns = Math.ceil((width - firstLeft) / CELL_SIZE);
  const rows = Math.ceil(height / CELL_SIZE);
  const isClear = new Uint8Array(columns * rows);
  const isStray = new Uint8Array(columns * rows);
  // What each cell shows now, from encode(), or 0 when empty.
  const painted = new Uint16Array(columns * rows);

  for (let column = 0; column < columns; column++) {
    const x = firstLeft + (column + 0.5) * CELL_SIZE;
    for (let row = 0; row < rows; row++) {
      const y = (row + 0.5) * CELL_SIZE;
      const cell = column * rows + row;
      isClear[cell] = Number(
        clearBoxes.some(
          (box) =>
            x > box.left && x < box.right && y > box.top && y < box.bottom,
        ),
      );
      isStray[cell] = Number(hasStrayPixel(column, row, x, width));
    }
  }

  function look(column: number, row: number, depth: number, seconds: number) {
    // The last rows are solid, to join a red area below.
    if (row >= rows - 2) return encode(DARK, CELL_SIZE, 1);

    const threshold = ditherThreshold(column, row);
    if (depth * 1.1 > threshold) {
      // Colors blend through the same dither as the squares.
      const shade = depth + (threshold - 0.5) * 0.4;
      const color = shade < 0.3 ? LIGHT : shade < 0.62 ? MEDIUM : DARK;
      // The curve keeps most of the wave light, then turns solid quickly.
      const opacity =
        CREST_OPACITY + (1 - CREST_OPACITY) * (depth / SOLID_DEPTH) ** 1.7;
      return encode(color, squareSize(depth), opacity);
    }

    if (isStray[column * rows + row]) {
      // Each one is off for part of its own cycle of 5 to 10 seconds.
      const cycle = 5 + noise(column, row, 2) * 5;
      if ((seconds / cycle + noise(column, row, 3)) % 1 < 0.75) {
        const color = noise(column, row, 5) < 0.6 ? LIGHT : MEDIUM;
        return encode(
          color,
          squareSize(noise(column, row, 4) * 0.4),
          0.15 + noise(column, row, 6) * 0.35,
        );
      }
    }

    return 0;
  }

  /** Repaints only the cells that changed since the last call. */
  return function paint(seconds: number) {
    for (let column = 0; column < columns; column++) {
      const left = firstLeft + column * CELL_SIZE;
      const x = (left + CELL_SIZE / 2) / width;
      const crest = height * (1 - waveHeight(shape, x, seconds, width < 768));

      for (let row = 0; row < rows; row++) {
        const cell = column * rows + row;
        if (isClear[cell]) continue;

        // 0 at the crest, 1 at the bottom of the canvas.
        const top = row * CELL_SIZE;
        const depth = (top + CELL_SIZE / 2 - crest) / (height - crest);
        const next = look(column, row, depth, seconds);
        if (next === painted[cell]) continue;

        painted[cell] = next;
        context.clearRect(left, top, CELL_SIZE, CELL_SIZE);
        if (next === 0) continue;

        const size = next % 64;
        const inset = Math.floor((CELL_SIZE - size) / 2);
        context.globalAlpha = Math.floor(next / 256) / OPACITY_STEPS;
        context.fillStyle = palette[Math.floor((next % 256) / 64)];
        context.fillRect(left + inset, top + inset, size, size);
      }
    }
  };
}

/**
 * A moving wave of dithered squares behind its parent's content, with stray
 * pixels around it. Elements in the parent marked with `data-keep-clear` get
 * no squares behind them.
 */
export function DitherWave({ shape = "slope" }: { shape?: Shape }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const clearElements = Array.from(
      parent.querySelectorAll<HTMLElement>("[data-keep-clear]"),
    );

    return startDitherLoop(
      canvas,
      (context, width, height) =>
        createWave(
          shape,
          context,
          width,
          height,
          clearElements.map((element) => layoutBox(element, parent)),
        ),
      // Text can change size when fonts load, which moves the clear areas.
      clearElements,
    );
  }, [shape]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-20 size-full"
    />
  );
}
