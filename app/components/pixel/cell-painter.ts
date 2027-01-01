import { CELL_SIZE, drawSquare, firstColumnLeft } from "./dither";
import type { Painter } from "./dither-loop";

/** Opacity changes in steps, so squares are not repainted on every frame. */
const OPACITY_STEPS = 20;

/** An empty cell. */
export const EMPTY = 0;

/**
 * Packs what a cell shows into one number, so changes are easy to spot.
 * `color` is a place in the palette, from 0 to 3. With `hasBacking`, the rest
 * of the cell gets the backing color.
 */
export function cellLook(
  color: number,
  size: number,
  opacity = 1,
  hasBacking = false,
) {
  const step = Math.ceil(Math.min(1, opacity) * OPACITY_STEPS);
  return Number(hasBacking) * 8192 + step * 256 + color * 64 + size;
}

type Cells = {
  width: number;
  height: number;
  /** Where row 0 starts. */
  firstTop?: number;
  palette: string[];
  backing?: string;
};

/**
 * Paints a canvas full of dithered cells. For every moment, `lookAtColumn` is
 * called once per column with its middle, from 0 to 1. It returns a function
 * that gives the look of each cell in that column, from its row and its
 * middle in pixels. Only cells that changed are painted again.
 */
export function createCellPainter(
  context: CanvasRenderingContext2D,
  { width, height, firstTop = 0, palette, backing = "" }: Cells,
  lookAtColumn: (
    column: number,
    x: number,
    seconds: number,
  ) => (row: number, y: number) => number,
): Painter {
  const { columns, rows, firstLeft } = countCells(width, height - firstTop);
  // What each cell shows now.
  const painted = new Uint16Array(columns * rows);

  return (seconds) => {
    for (let column = 0; column < columns; column++) {
      const left = firstLeft + column * CELL_SIZE;
      const lookAt = lookAtColumn(
        column,
        (left + CELL_SIZE / 2) / width,
        seconds,
      );

      for (let row = 0; row < rows; row++) {
        const top = firstTop + row * CELL_SIZE;
        const next = lookAt(row, top + CELL_SIZE / 2);
        const cell = column * rows + row;
        if (next === painted[cell]) continue;

        painted[cell] = next;
        context.clearRect(left, top, CELL_SIZE, CELL_SIZE);
        if (next === EMPTY) continue;

        context.globalAlpha = Math.floor((next % 8192) / 256) / OPACITY_STEPS;
        if (next >= 8192) {
          context.fillStyle = backing;
          context.fillRect(left, top, CELL_SIZE, CELL_SIZE);
        }
        context.fillStyle = palette[Math.floor((next % 256) / 64)];
        drawSquare(context, left, top, next % 64);
      }
    }
  };
}

/** The cells that cover an area. The first column can start outside of it. */
export function countCells(width: number, height: number) {
  const firstLeft = firstColumnLeft(width);
  return {
    firstLeft,
    columns: Math.ceil((width - firstLeft) / CELL_SIZE),
    rows: Math.ceil(height / CELL_SIZE),
  };
}
