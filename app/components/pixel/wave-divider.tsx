import { type CSSProperties, useEffect, useRef } from "react";

import { cellLook, createCellPainter, EMPTY } from "./cell-painter";
import { CELL_SIZE, ditherColors, ditherThreshold, squareSize } from "./dither";
import { startDitherLoop } from "./dither-loop";

/** From the edge of the wave to its solid part. */
const palettes = {
  red: [ditherColors.light, ditherColors.medium, ditherColors.dark],
  orange: ["#ffe14d", ditherColors.light, ditherColors.medium],
  // Ends in the background of the footer's community section, and of the story
  // on the about page.
  maroon: [ditherColors.medium, ditherColors.dark, "#2a0b09"],
};

/** Same as the polka dots in values.css. */
const DOT_COLOR = "#f7854a";
/** How far an orange wave reaches into the section with the polka dots. */
const BLEND_HEIGHT = 10 * CELL_SIZE;
/** Places in the palettes. The dot color comes after the others. */
const SOLID = 2;
const DOT = 3;

type Color = keyof typeof palettes;
type Shape = "ribbon" | "drip" | "rise";

/** From about -1 to 1, slowly moving sideways. */
function ripple(x: number, seconds: number) {
  return (
    Math.sin(x * 7 - seconds * 0.6) * 0.6 +
    Math.sin(x * 15 + seconds * 0.4) * 0.4
  );
}

/**
 * How full the wave is, from 0 to 1. Each shape gets the `x` of a column with
 * its ripple, and returns the density for each `y`. Those go 0 to 1 too.
 */
const densities: Record<
  Shape,
  (x: number, seconds: number, rippled: number) => (y: number) => number
> = {
  // Full in the middle, fading out above and below.
  ribbon(x, seconds, rippled) {
    const middle = 0.5 + rippled * 0.13;
    const halfWidth = 0.31 + Math.sin(x * 4 + seconds * 0.3) * 0.05;
    return (y) => 1 - Math.abs(y - middle) / halfWidth;
  },
  // Full at the top, fading out below.
  drip(_x, _seconds, rippled) {
    return (y) => 1 - y / (0.72 + rippled * 0.24);
  },
  // Full at the bottom, fading out above.
  rise(_x, _seconds, rippled) {
    return (y) => 1 - (1 - y) / (0.72 + rippled * 0.24);
  },
};

/**
 * How many squares in the dot color there are, from 0 to 1. Most at the border
 * and fewer to both sides. `depth` is the distance into the section, and
 * negative in the wave.
 */
function blendDensity(depth: number, rippled: number) {
  const reach = depth > 0 ? BLEND_HEIGHT : BLEND_HEIGHT / 2;
  return 0.85 * (1 - Math.abs(depth) / (reach * (0.75 + rippled * 0.25)));
}

/** In orange, the canvas also covers the edge of the solid section. */
function createWave(
  shape: Shape,
  color: Color,
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
) {
  // The orange section has polka dots.
  const blend = color === "orange";
  const waveHeight = height - (blend ? BLEND_HEIGHT : 0);
  const waveTop = blend && shape === "drip" ? BLEND_HEIGHT : 0;

  return createCellPainter(
    context,
    {
      width,
      height,
      // The rows of a rise line up with the section below it.
      firstTop: shape === "rise" ? (waveHeight % CELL_SIZE) - CELL_SIZE : 0,
      palette: [...palettes[color], DOT_COLOR],
      backing: palettes[color][SOLID],
    },
    (column, x, seconds) => {
      const rippled = ripple(x, seconds);
      const densityAt = densities[shape](x, seconds, rippled);

      return (row, top) => {
        const y = (top - waveTop) / waveHeight;
        // Distance from the solid section, negative inside of it.
        const distance =
          (shape === "drip" ? y : shape === "rise" ? 1 - y : 1) * waveHeight;
        const density = densityAt(y);
        const threshold = ditherThreshold(column, row);

        let look = EMPTY;
        if (distance < 0) {
          // The section has its own background here.
        } else if (distance < CELL_SIZE) {
          look = cellLook(SOLID, CELL_SIZE);
        } else if (density * 1.1 > threshold) {
          const shade = density + (threshold - 0.5) * 0.4;
          look = cellLook(
            shade < 0.35 ? 0 : shade < 0.7 ? 1 : SOLID,
            squareSize(density),
          );
        }

        const isOrange = distance < 0 || look === cellLook(SOLID, CELL_SIZE);
        if (blend && isOrange) {
          const dots = blendDensity(-distance, rippled);
          if (dots > threshold) {
            look = cellLook(DOT, squareSize(dots), 1, distance > 0);
          }
        }
        return look;
      };
    },
  );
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
      createWave(shape, color, context, width, height),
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
