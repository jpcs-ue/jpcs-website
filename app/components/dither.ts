/** Size of one pixel cell. A divisor of 48 lines up with the background grid. */
export const CELL_SIZE = 16;

/** The dark color matches the red section below the hero. */
export const ditherColors = {
  light: "#faae40",
  medium: "#f05a28",
  dark: "#be1e2d",
  darkest: "#8a070a",
};

// 8 by 8 Bayer matrix: the order in which a cell's neighbors switch on.
const bayer = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

/** How dense a pattern must be, from 0 to 1, before this cell is filled. */
export function ditherThreshold(column: number, row: number) {
  // "& 7" is a modulo 8 that also works for negative numbers.
  return (bayer[row & 7][column & 7] + 0.5) / 64;
}

/** A number from 0 to 1 that looks random but is always the same per cell and seed. */
export function noise(column: number, row: number, seed: number) {
  const value = Math.sin(column * 127.1 + row * 311.7 + seed * 74.7) * 43758.5;
  return value - Math.floor(value);
}

/** Squares grow with density, from 0 to 1. */
export function squareSize(density: number) {
  return Math.round(CELL_SIZE * Math.min(1, 0.4 + density * 0.75));
}

/** Left edge of column 0, on a line of the grid, which centers a cell. */
export function firstColumnLeft(width: number, cellSize = CELL_SIZE) {
  return Math.round((width / 2 - 24) % cellSize) - cellSize;
}

/** Matches the canvas resolution to its size on screen. */
export function fitCanvas(
  canvas: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
) {
  const scale = Math.min(window.devicePixelRatio, 2);
  canvas.width = canvas.clientWidth * scale;
  canvas.height = canvas.clientHeight * scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

export type Box = { left: number; top: number; right: number; bottom: number };

/**
 * Where an element sits in `ancestor` once its animation is over, plus some
 * space around it. getBoundingClientRect would include the animation's offset.
 */
export function layoutBox(element: HTMLElement, ancestor: Element): Box {
  let left = 0;
  let top = 0;
  let current: Element | null = element;
  while (current instanceof HTMLElement && current !== ancestor) {
    left += current.offsetLeft;
    top += current.offsetTop;
    current = current.offsetParent;
  }

  return {
    left: left - CELL_SIZE,
    top: top - CELL_SIZE,
    right: left + element.offsetWidth + CELL_SIZE,
    bottom: top + element.offsetHeight + CELL_SIZE,
  };
}
