import { useEffect, useRef } from "react";

import { firstColumnLeft, layoutBox } from "~/components/pixel/dither";
import { useContentVisible } from "~/components/layout/splash";

/** Bigger than the wave's pixels. A divisor of 48 lines up with the grid. */
const PIXEL_SIZE = 24;
const STEPS_PER_SECOND = 20;
/** One circuit for this many columns of the screen. */
const COLUMNS_PER_CIRCUIT = 5;
/** Empty pixels to keep between circuits, and around text. */
const CIRCUIT_GAP = 3;
/** Routes to try for each circuit. The tallest one wins. */
const ROUTES_TO_TRY = 8;
/** Steps a finished circuit rests before and after its signal runs. */
const REST_STEPS = 30;

const colors = {
  wire: "#e9e9ec",
  ring: "#fcdcb4",
  tip: "#faae40",
};

// The 8 pixels around a center, in drawing order from the bottom.
const ringOffsets = [
  { x: 0, y: 1 },
  { x: 1, y: 1 },
  { x: 1, y: 0 },
  { x: 1, y: -1 },
  { x: 0, y: -1 },
  { x: -1, y: -1 },
  { x: -1, y: 0 },
  { x: -1, y: 1 },
];

type Pixel = { x: number; y: number; color: string };
/** `step` counts up through drawing, signal and erasing. Negative waits. */
type Circuit = { pixels: Pixel[]; step: number };

function randomInteger(from: number, to: number) {
  return from + Math.floor(Math.random() * (to - from + 1));
}

/** Keeps track of used pixels, and finds room for new circuits. */
function createBoard(columns: number, rows: number) {
  const used = new Uint8Array(columns * rows);
  const isUsed = (x: number, y: number) =>
    x >= 0 &&
    y >= 0 &&
    x < columns &&
    y < rows &&
    used[y * columns + x] === 1;

  /** Whether a square around a center is free of other circuits and text. */
  function hasRoom(centerX: number, centerY: number, reach: number) {
    // Edges of the board need no gap, only a single pixel of margin.
    if (centerX < 1 || centerX > columns - 2 || centerY < 1) return false;
    for (let y = centerY - reach; y <= centerY + reach; y++) {
      for (let x = centerX - reach; x <= centerX + reach; x++) {
        if (isUsed(x, y)) return false;
      }
    }
    return true;
  }

  function ring(centerX: number, centerY: number): Pixel[] {
    return ringOffsets.map((offset) => ({
      x: centerX + offset.x,
      y: centerY + offset.y,
      color: colors.ring,
    }));
  }

  /** Plans a wire that climbs from the ground, stepping sideways, to a ring. */
  function planCircuit(): Pixel[] | undefined {
    let x = randomInteger(1, columns - 2);
    let y = rows - 1;
    if (!hasRoom(x, y, CIRCUIT_GAP)) return;

    const wire: Pixel[] = [{ x, y, color: colors.wire }];
    const topRow = randomInteger(3, Math.floor(rows * 0.4));

    /** Adds up to `length` pixels, and stops early when something is near. */
    const extend = (stepX: number, stepY: number, length: number) => {
      for (let step = 0; step < length; step++) {
        if (!hasRoom(x + stepX, y + stepY, CIRCUIT_GAP)) return step;
        x += stepX;
        y += stepY;
        wire.push({ x, y, color: colors.wire });
      }
      return length;
    };

    while (y > topRow) {
      if (extend(0, -1, randomInteger(4, 9)) < 2) break;
      if (y <= topRow) break;
      const side = Math.random() < 0.5 ? 1 : -1;
      // Try the other side when the first one is blocked.
      if (extend(side, 0, randomInteger(2, 4)) === 0) {
        extend(-side, 0, randomInteger(2, 4));
      }
    }

    // Remove a sideways end, so the last pixel always points up.
    while (wire.length > 1 && wire[wire.length - 2].y === y) {
      wire.pop();
      x = wire[wire.length - 1].x;
    }
    if (wire.length < 6) return;

    // End in a ring if it fits on top, else in a single dot.
    if (y < 4 || x < 2 || x > columns - 3 || !hasRoom(x, y - 2, CIRCUIT_GAP + 1)) {
      wire[wire.length - 1].color = colors.ring;
      return wire;
    }
    return [...wire, ...ring(x, y - 2)];
  }

  return {
    /** Marks an area, in pixel columns and rows, as off limits. */
    block(left: number, top: number, right: number, bottom: number) {
      for (let y = Math.max(0, top); y <= Math.min(rows - 1, bottom); y++) {
        for (let x = Math.max(0, left); x <= Math.min(columns - 1, right); x++) {
          used[y * columns + x] = 1;
        }
      }
    },
    /** Reserves the tallest route found for a new circuit, if there is one. */
    addCircuit(step: number): Circuit | undefined {
      let tallest: Pixel[] | undefined;
      let tallestTop = rows;
      for (let route = 0; route < ROUTES_TO_TRY; route++) {
        const pixels = planCircuit();
        if (!pixels) continue;
        const top = Math.min(...pixels.map((pixel) => pixel.y));
        if (top < tallestTop) {
          tallest = pixels;
          tallestTop = top;
        }
      }
      if (!tallest) return;

      for (const { x, y } of tallest) used[y * columns + x] = 1;
      return { pixels: tallest, step };
    },
    release({ x, y }: Pixel) {
      used[y * columns + x] = 0;
    },
  };
}

/**
 * Circuits that grow in pixels from the bottom of its parent, carry a signal
 * to the top, and disappear. They sit above the background grid, below the
 * wave, and go around elements marked with `data-keep-clear`.
 */
export function CircuitPixels() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isContentVisible = useContentVisible();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const parent = canvas?.parentElement;
    if (!canvas || !context || !parent || !isContentVisible) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clearElements =
      parent.querySelectorAll<HTMLElement>("[data-keep-clear]");
    let frame = 0;

    const start = () => {
      cancelAnimationFrame(frame);
      // Whole pixels stay sharp without a high resolution canvas.
      const width = (canvas.width = canvas.clientWidth);
      const height = (canvas.height = canvas.clientHeight);
      const firstLeft = firstColumnLeft(width, PIXEL_SIZE);
      const columns = Math.ceil((width - firstLeft) / PIXEL_SIZE);
      const rows = Math.ceil(height / PIXEL_SIZE);
      if (columns < 5 || rows < 5) return;

      const board = createBoard(columns, rows);
      for (const element of clearElements) {
        const box = layoutBox(element, parent);
        board.block(
          Math.floor((box.left - firstLeft) / PIXEL_SIZE),
          Math.floor(box.top / PIXEL_SIZE),
          Math.floor((box.right - firstLeft) / PIXEL_SIZE),
          Math.floor(box.bottom / PIXEL_SIZE),
        );
      }
      const count = Math.ceil(columns / COLUMNS_PER_CIRCUIT);

      const paint = ({ x, y, color }: Pixel, override?: string) => {
        context.fillStyle = override ?? color;
        context.fillRect(
          firstLeft + x * PIXEL_SIZE + 1,
          y * PIXEL_SIZE + 1,
          PIXEL_SIZE - 1,
          PIXEL_SIZE - 1,
        );
      };
      const erase = (pixel: Pixel) => {
        context.clearRect(
          firstLeft + pixel.x * PIXEL_SIZE,
          pixel.y * PIXEL_SIZE,
          PIXEL_SIZE,
          PIXEL_SIZE,
        );
        board.release(pixel);
      };

      if (reducedMotion.matches) {
        for (let index = 0; index < count; index++) {
          board.addCircuit(0)?.pixels.forEach((pixel) => paint(pixel));
        }
        return;
      }

      /** Moves a bright tip to `index`, and restores the pixel behind it. */
      const moveTip = (pixels: Pixel[], index: number) => {
        if (index > 0 && index <= pixels.length) paint(pixels[index - 1]);
        if (index >= 0 && index < pixels.length) {
          paint(pixels[index], colors.tip);
        }
      };

      /** Advances one step. Returns false once the circuit is gone. */
      const advance = (circuit: Circuit) => {
        const { pixels } = circuit;
        const step = circuit.step++;
        const signal = step - pixels.length - REST_STEPS;
        const erased = signal - pixels.length - REST_STEPS;

        moveTip(pixels, step);
        moveTip(pixels, signal);
        if (erased >= 0 && erased < pixels.length) erase(pixels[erased]);
        return erased < pixels.length;
      };

      // Spread the first circuits over a few seconds.
      let circuits = Array.from({ length: count }, () =>
        board.addCircuit(-randomInteger(0, 100)),
      ).filter((circuit) => circuit !== undefined);
      let lastStep = 0;

      const loop = (now: number) => {
        if (now - lastStep >= 1000 / STEPS_PER_SECOND) {
          lastStep = now;
          circuits = circuits.filter(advance);
          if (circuits.length < count) {
            const circuit = board.addCircuit(-randomInteger(0, 40));
            if (circuit) circuits.push(circuit);
          }
        }
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    };

    // Also runs once right away.
    const resizeObserver = new ResizeObserver(start);
    resizeObserver.observe(canvas);
    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      reducedMotion.removeEventListener("change", start);
    };
  }, [isContentVisible]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-25 size-full"
    />
  );
}
