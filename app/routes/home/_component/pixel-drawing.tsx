import { type MotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { noise } from "~/components/dither";
import { prefersReducedMotion } from "~/components/pixel-light";

/** Pixels this close to the pointer move out of its way, in drawing pixels. */
const PUSH_RADIUS = 5;
const PUSH_DISTANCE = 3;

type Pixel = { x: number; y: number; color: string; start: number };
export type Drawing = { columns: number; rows: number; pixels: Pixel[] };

/**
 * Turns lines of text into a drawing. Each character is a pixel in the color
 * it has in `colors`, and dots are empty. `startOf` tells when each pixel
 * appears, from 0 to 1. By default they build up from the bottom.
 */
export function createDrawing(
  lines: string[],
  colors: Record<string, string>,
  startOf = (_type: string, x: number, y: number) =>
    (1 - y / lines.length) * 0.75 + noise(x, y, 1) * 0.2,
): Drawing {
  const pixels: Pixel[] = [];
  lines.forEach((line, y) => {
    Array.from(line).forEach((type, x) => {
      if (type === ".") return;
      pixels.push({ x, y, color: colors[type], start: startOf(type, x, y) });
    });
  });

  return { columns: lines[0].length, rows: lines.length, pixels };
}

type PixelDrawingProps = {
  drawing: Drawing;
  /** Draws the pixels one by one as this goes from 0 to 1. */
  progress: MotionValue<number>;
  className?: string;
};

/**
 * Its pixels make way for the pointer while that is over the closest parent
 * with data-pixel-hover.
 */
export function PixelDrawing({
  drawing: { columns, rows, pixels },
  progress,
  className = "",
}: PixelDrawingProps) {
  const ref = useRef<SVGSVGElement>(null);
  const isMotionReduced = useReducedMotion();

  useEffect(() => {
    const squares = ref.current?.children;
    if (!squares || isMotionReduced) return;

    const draw = (value: number) => {
      pixels.forEach(({ start }, index) => {
        squares[index].setAttribute(
          "visibility",
          value >= start ? "visible" : "hidden",
        );
      });
    };

    draw(progress.get());
    const stop = progress.on("change", draw);
    return () => {
      stop();
      draw(1);
    };
  }, [pixels, progress, isMotionReduced]);

  useEffect(() => {
    const svg = ref.current;
    const area = svg?.closest<HTMLElement>("[data-pixel-hover]");
    if (!svg || !area) return;

    const squares = Array.from(svg.children) as SVGRectElement[];

    const pushAway = (event: PointerEvent) => {
      if (prefersReducedMotion()) return;

      const box = svg.getBoundingClientRect();
      const pointerX = ((event.clientX - box.left) / box.width) * columns;
      const pointerY = ((event.clientY - box.top) / box.height) * rows;

      pixels.forEach(({ x, y }, index) => {
        const awayX = x + 0.5 - pointerX;
        const awayY = y + 0.5 - pointerY;
        const distance = Math.hypot(awayX, awayY) || 1;
        const push = Math.max(0, 1 - distance / PUSH_RADIUS) * PUSH_DISTANCE;
        // Whole steps keep the pixels on their grid.
        const moveX = Math.round((awayX / distance) * push);
        const moveY = Math.round((awayY / distance) * push);
        squares[index].style.transform =
          moveX || moveY ? `translate(${moveX}px, ${moveY}px)` : "";
      });
    };

    const release = () => {
      for (const square of squares) square.style.transform = "";
    };

    area.addEventListener("pointermove", pushAway);
    area.addEventListener("pointerleave", release);
    return () => {
      area.removeEventListener("pointermove", pushAway);
      area.removeEventListener("pointerleave", release);
      release();
    };
  }, [columns, rows, pixels]);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox={`0 0 ${columns} ${rows}`}
      shapeRendering="crispEdges"
      className={`overflow-visible ${className}`}
    >
      {pixels.map(({ x, y, color }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          fill={color}
          className="transition-transform duration-200 ease-out"
        />
      ))}
    </svg>
  );
}
