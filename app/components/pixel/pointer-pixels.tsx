import { useEffect, useRef } from "react";

import {
  CELL_SIZE,
  ditherColors,
  drawSquare,
  firstColumnLeft,
  fitCanvas,
  noise,
  squareSize,
} from "./dither";

const RADIUS = CELL_SIZE * 6;
/** Seconds until the pixels left behind the pointer are gone. */
const FADE_SECONDS = 0.9;
/** How long a cell keeps its random look before it gets a new one. */
const SHUFFLE_SECONDS = 0.5;
/** How visible the blob is on elements with data-fade-pointer, from 0 to 1. */
const FADED_OPACITY = 0.25;
/** The blob starts to fade this many pixels before it reaches them. */
const FADE_DISTANCE = CELL_SIZE * 4;

/** A place the pointer has been. `y` counts from the top of the page. */
type TrailPoint = { x: number; y: number; time: number };

/**
 * A blob of pixels that follows the pointer over the whole page. It sits
 * behind the text but in front of section backgrounds, which need a z-index
 * of -20 or lower. Its parent must start at the top of the background grid.
 */
export function PointerPixels() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !parent) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let trail: TrailPoint[] = [];
    let frame = 0;

    const paint = () => {
      const now = performance.now() / 1000;
      const { clientWidth: width, clientHeight: height } = canvas;
      context.clearRect(0, 0, width, height);

      trail = trail.filter((point) => now - point.time < FADE_SECONDS);
      if (trail.length === 0) {
        // Nothing left to show, so stop until the pointer moves again.
        frame = 0;
        return;
      }

      const points = trail.map(({ x, y, time }) => ({
        x,
        y: y - window.scrollY,
        life: 1 - (now - time) / FADE_SECONDS,
      }));
      // In the whole document, for the footer. Looked up each time, because these can be replaced on the page.
      const redAreas = Array.from(
        document.querySelectorAll("[data-red-section]"),
        (section) => section.getBoundingClientRect(),
      );
      const fadeAreas = Array.from(
        document.querySelectorAll("[data-fade-pointer]"),
        (element) => element.getBoundingClientRect(),
      );
      const firstLeft = firstColumnLeft(width);
      const firstTop = Math.round(parent.getBoundingClientRect().top);

      // Only look at cells the blob can reach.
      const xs = points.map((point) => point.x);
      const ys = points.map((point) => point.y);
      const toColumn = (x: number) => Math.floor((x - firstLeft) / CELL_SIZE);
      const toRow = (y: number) => Math.floor((y - firstTop) / CELL_SIZE);
      const lastColumn = toColumn(Math.min(width, Math.max(...xs) + RADIUS));
      const lastRow = toRow(Math.min(height, Math.max(...ys) + RADIUS));

      for (
        let column = toColumn(Math.max(0, Math.min(...xs) - RADIUS));
        column <= lastColumn;
        column++
      ) {
        for (
          let row = toRow(Math.max(0, Math.min(...ys) - RADIUS));
          row <= lastRow;
          row++
        ) {
          const left = firstLeft + column * CELL_SIZE;
          const top = firstTop + row * CELL_SIZE;
          const x = left + CELL_SIZE / 2;
          const y = top + CELL_SIZE / 2;

          let strength = 0;
          for (const point of points) {
            const distance = Math.hypot(point.x - x, point.y - y);
            strength = Math.max(strength, (1 - distance / RADIUS) * point.life);
          }
          if (strength <= 0) continue;

          // Cells shuffle at different moments, so they never all jump at once.
          const seed = Math.floor(
            now / SHUFFLE_SECONDS + noise(column, row, 0),
          );
          if (strength * 1.2 <= noise(column, row, seed)) continue;
          const variation = noise(column, row, seed + 0.5) - 0.5;

          // Dark pixels on red and bright ones elsewhere keep text readable.
          const isOnRed = redAreas.some(
            (area) => y > area.top && y < area.bottom,
          );
          if (isOnRed) context.fillStyle = ditherColors.darkest;
          else if (strength + variation * 0.5 < 0.4) context.fillStyle = ditherColors.light;
          else context.fillStyle = ditherColors.medium;

          const fadeDistance = Math.min(
            FADE_DISTANCE,
            ...fadeAreas.map((area) => distanceTo(area, x, y)),
          );
          context.globalAlpha =
            FADED_OPACITY + (1 - FADED_OPACITY) * (fadeDistance / FADE_DISTANCE);

          const size = squareSize(Math.max(strength + variation * 0.6, 0.1));
          drawSquare(context, left, top, size);
        }
      }

      frame = requestAnimationFrame(paint);
    };

    const followPointer = (event: PointerEvent) => {
      // Drawing while a finger scrolls makes phones lag.
      if (reducedMotion.matches || event.pointerType === "touch") return;

      const x = event.clientX;
      const y = event.clientY + window.scrollY;
      const time = performance.now() / 1000;
      const last = trail.at(-1);
      // Points closer than a cell look the same, so refresh the last one.
      if (last && Math.hypot(x - last.x, y - last.y) < CELL_SIZE) {
        last.time = time;
      } else {
        trail.push({ x, y, time });
      }

      if (frame === 0) frame = requestAnimationFrame(paint);
    };

    const resizeObserver = new ResizeObserver(() => fitCanvas(canvas, context));
    resizeObserver.observe(canvas);
    window.addEventListener("pointermove", followPointer, { passive: true });
    window.addEventListener("pointerdown", followPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", followPointer);
      window.removeEventListener("pointerdown", followPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 size-full pointer-coarse:hidden"
    />
  );
}

/** Pixels between a point and the nearest edge of an area. 0 when inside. */
function distanceTo(area: DOMRect, x: number, y: number) {
  const distanceX = Math.max(area.left - x, 0, x - area.right);
  const distanceY = Math.max(area.top - y, 0, y - area.bottom);
  return Math.hypot(distanceX, distanceY);
}
