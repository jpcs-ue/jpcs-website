import { useEffect, useRef } from "react";

import { cellLook, countCells, createCellPainter, EMPTY } from "./cell-painter";
import {
  type Box,
  CELL_SIZE,
  ditherColors,
  ditherThreshold,
  layoutBox,
  noise,
  squareSize,
} from "./dither";
import { startDitherLoop } from "./dither-loop";

/** Opacity at the crest, and how deep into the wave it turns solid (0 to 1). */
const CREST_OPACITY = 0.08;
const SOLID_DEPTH = 0.9;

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

/** A pixel that is off for part of its own cycle. All times are in seconds. */
type Stray = { cycle: number; offset: number; look: number };

function createStray(column: number, row: number): Stray {
  return {
    cycle: 5 + noise(column, row, 2) * 5,
    offset: noise(column, row, 3),
    look: cellLook(
      noise(column, row, 5) < 0.6 ? LIGHT : MEDIUM,
      squareSize(noise(column, row, 4) * 0.4),
      0.15 + noise(column, row, 6) * 0.35,
    ),
  };
}

/** Prepares everything that only depends on size, and returns a painter. */
function createWave(
  shape: Shape,
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  clearBoxes: Box[],
) {
  const { firstLeft, columns, rows } = countCells(width, height);
  const isClear = new Uint8Array(columns * rows);
  const strays = new Array<Stray | undefined>(columns * rows).fill(undefined);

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
      if (hasStrayPixel(column, row, x, width)) {
        strays[cell] = createStray(column, row);
      }
    }
  }

  return createCellPainter(
    context,
    { width, height, palette },
    (column, x, seconds) => {
      const crest = height * (1 - waveHeight(shape, x, seconds, width < 768));

      return (row, y) => {
        const cell = column * rows + row;
        if (isClear[cell]) return EMPTY;
        // The last rows are solid, to join a red area below.
        if (row >= rows - 2) return cellLook(DARK, CELL_SIZE);

        // 0 at the crest, 1 at the bottom of the canvas.
        const depth = (y - crest) / (height - crest);
        const threshold = ditherThreshold(column, row);
        if (depth * 1.1 > threshold) {
          // Colors blend through the same dither as the squares.
          const shade = depth + (threshold - 0.5) * 0.4;
          const color = shade < 0.3 ? LIGHT : shade < 0.62 ? MEDIUM : DARK;
          // The curve keeps most of the wave light, then turns solid quickly.
          const opacity =
            CREST_OPACITY + (1 - CREST_OPACITY) * (depth / SOLID_DEPTH) ** 1.7;
          return cellLook(color, squareSize(depth), opacity);
        }

        const stray = strays[cell];
        const isOn =
          stray && (seconds / stray.cycle + stray.offset) % 1 < 0.75;
        return isOn ? stray.look : EMPTY;
      };
    },
  );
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
