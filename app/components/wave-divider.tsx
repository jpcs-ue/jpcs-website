import { type CSSProperties, useEffect, useRef } from "react";

import {
  CELL_SIZE,
  ditherColors,
  ditherThreshold,
  firstColumnLeft,
  squareSize,
} from "./dither";
import { type Painter, startDitherLoop } from "./dither-loop";

/** From the edge of the wave to its solid part. */
const palettes = {
  red: [ditherColors.light, ditherColors.medium, ditherColors.dark],
  orange: ["#ffe14d", ditherColors.light, ditherColors.medium],
  // Ends in the background of the footer's community section.
  maroon: [ditherColors.medium, ditherColors.dark, "#2a0b09"],
};

/** Same as the polka dots in values.css. */
const DOT_COLOR = "#f7854a";
/** How far an orange wave reaches into the section with the polka dots. */
const BLEND_HEIGHT = 10 * CELL_SIZE;
/** Place of the dot color in the palette. */
const DOT_SHADE = 3;

type Color = keyof typeof palettes;
type Shape = "ribbon" | "drip" | "rise";

/** From about -1 to 1, slowly moving sideways. */
function ripple(x: number, seconds: number) {
  return (
    Math.sin(x * 7 - seconds * 0.6) * 0.6 +
    Math.sin(x * 15 + seconds * 0.4) * 0.4
  );
}

/** How full the wave is at a point, from 0 to 1. `x` and `y` go 0 to 1 too. */
const densities: Record<
  Shape,
  (x: number, y: number, seconds: number) => number
> = {
  // Full in the middle, fading out above and below.
  ribbon(x, y, seconds) {
    const middle = 0.5 + ripple(x, seconds) * 0.13;
    const halfWidth = 0.31 + Math.sin(x * 4 + seconds * 0.3) * 0.05;
    return 1 - Math.abs(y - middle) / halfWidth;
  },
  // Full at the top, fading out below.
  drip(x, y, seconds) {
    return 1 - y / (0.72 + ripple(x, seconds) * 0.24);
  },
  // Full at the bottom, fading out above.
  rise(x, y, seconds) {
    return 1 - (1 - y) / (0.72 + ripple(x, seconds) * 0.24);
  },
};

/**
 * How many squares in the dot color there are, from 0 to 1. Most at the border
 * and fewer to both sides. `depth` is the distance into the section, and
 * negative in the wave.
 */
function blendDensity(x: number, depth: number, seconds: number) {
  const reach = depth > 0 ? BLEND_HEIGHT : BLEND_HEIGHT / 2;
  return (
    0.85 * (1 - Math.abs(depth) / (reach * (0.75 + ripple(x, seconds) * 0.25)))
  );
}

/** In orange, the canvas also covers the edge of the solid section. */
function createPainter(
  shape: Shape,
  color: Color,
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
): Painter {
  // The orange section has polka dots.
  const blend = color === "orange";
  const palette = [...palettes[color], DOT_COLOR];
  const blendHeight = blend ? BLEND_HEIGHT : 0;
  const waveHeight = height - blendHeight;
  const waveTop = shape === "drip" ? blendHeight : 0;
  const firstLeft = firstColumnLeft(width);
  const columns = Math.ceil((width - firstLeft) / CELL_SIZE);
  // The rows of a rise line up with the section below it.
  const firstTop = shape === "rise" ? (waveHeight % CELL_SIZE) - CELL_SIZE : 0;
  const rows = Math.ceil((height - firstTop) / CELL_SIZE);
  // What each cell shows now, so only changed cells are painted.
  const painted = new Uint8Array(columns * rows);

  return (seconds) => {
    for (let column = 0; column < columns; column++) {
      const left = firstLeft + column * CELL_SIZE;
      const x = (left + CELL_SIZE / 2) / width;

      for (let row = 0; row < rows; row++) {
        const top = firstTop + row * CELL_SIZE;
        const y = (top + CELL_SIZE / 2 - waveTop) / waveHeight;
        // Distance from the solid section, negative inside of it.
        const distance =
          (shape === "drip" ? y : shape === "rise" ? 1 - y : 1) * waveHeight;
        const density = densities[shape](x, y, seconds);
        const threshold = ditherThreshold(column, row);

        let next = 0;
        if (distance < 0) {
          // The section has its own background here.
        } else if (distance < CELL_SIZE) {
          next = 2 * 64 + CELL_SIZE;
        } else if (density * 1.1 > threshold) {
          const shade = density + (threshold - 0.5) * 0.4;
          const color = shade < 0.35 ? 0 : shade < 0.7 ? 1 : 2;
          next = color * 64 + squareSize(density);
        }

        const isOrange = distance < 0 || next === 2 * 64 + CELL_SIZE;
        if (blend && isOrange) {
          const dots = blendDensity(x, -distance, seconds);
          if (dots > threshold) next = DOT_SHADE * 64 + squareSize(dots);
        }

        const cell = column * rows + row;
        if (next === painted[cell]) continue;
        painted[cell] = next;
        context.clearRect(left, top, CELL_SIZE, CELL_SIZE);
        if (next === 0) continue;

        const size = next % 64;
        const shade = Math.floor(next / 64);
        if (shade === DOT_SHADE && distance > 0) {
          context.fillStyle = palette[2];
          context.fillRect(left, top, CELL_SIZE, CELL_SIZE);
        }
        const inset = Math.floor((CELL_SIZE - size) / 2);
        context.fillStyle = palette[shade];
        context.fillRect(left + inset, top + inset, size, size);
      }
    }
  };
}

/**
 * A moving wave of dithered squares on the border between two sections. Takes
 * no space. A "ribbon" lies across the border. A "drip" hangs from a
 * section above it in the same color, and a "rise" stands on one below it.
 * The orange ones also reach into that section and blend with its polka dots.
 */
export function WaveDivider({
  shape,
  color = "red",
}: {
  shape: Shape;
  color?: Color;
}) {
  const blend = color === "orange";
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    return startDitherLoop(canvas, (context, width, height) =>
      createPainter(shape, color, context, width, height),
    );
  }, [shape, color]);

  return (
    // In front of section backgrounds, behind the pointer pixels. Overlaps the
    // solid section by a pixel, so no gap shows between them.
    <div aria-hidden="true" className="relative h-0">
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute left-0 -z-15 h-[calc(var(--wave-height)+var(--blend))] w-full ${
          {
            ribbon: "top-0 -translate-y-1/2",
            drip: "top-[calc(-1px-var(--blend))]",
            rise: "bottom-[calc(-1px-var(--blend))]",
          }[shape]
        }`}
        style={{ "--blend": `${blend ? BLEND_HEIGHT : 0}px` } as CSSProperties}
      />
    </div>
  );
}
