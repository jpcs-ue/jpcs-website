import { type MotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { CELL_SIZE, ditherThreshold } from "~/components/dither";

import { BULB_CENTER } from "./light-bulb";

/** From weak to strong light. See-through, so the red stays visible. */
const LIGHT_COLORS = [
  "rgb(255 225 77 / 0.1)",
  "rgb(255 225 77 / 0.2)",
  "rgb(255 225 77 / 0.32)",
  "rgb(255 225 77 / 0.45)",
];
/** How far the light reaches, compared to the longest side of the screen. */
const REACH = 0.75;
const BEAMS = 12;

/**
 * A big pixelated light around the bulb. It grows as `progress` goes from 0
 * to 1. Goes in the same parent as the bulb, and continues below it.
 */
export function BulbLight({ progress }: { progress: MotionValue<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isMotionReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = canvas?.parentElement;
    const bulb = area?.parentElement?.querySelector(".chapter-bulb");
    const context = canvas?.getContext("2d");
    if (!canvas || !area || !bulb || !context) return;

    const paint = () => {
      const { width: columns, height: rows } = canvas;
      context.clearRect(0, 0, columns, rows);
      const size = isMotionReduced ? 1 : progress.get();
      if (size <= 0) return;

      const areaBox = area.getBoundingClientRect();
      const bulbBox = bulb.getBoundingClientRect();
      // The bulb is drawn in square pixels, 14 across.
      const bulbPixel = bulbBox.width / 14;
      const centerX = bulbBox.left - areaBox.left + BULB_CENTER.x * bulbPixel;
      const centerY = bulbBox.top - areaBox.top + BULB_CENTER.y * bulbPixel;
      const radius =
        Math.max(window.innerWidth, window.innerHeight) * REACH * size;

      for (let row = 0; row < rows; row++) {
        // Fade out at the edges, so the light never ends in a straight line.
        // The top edge only shows when the section doesn't pin.
        const bottomFade = Math.min(1, (rows - row) / (rows * 0.4));
        const topFade = isMotionReduced ? Math.min(1, row / 10) : 1;
        for (let column = 0; column < columns; column++) {
          const x = (column + 0.5) * CELL_SIZE - centerX;
          const y = (row + 0.5) * CELL_SIZE - centerY;
          const strength = 1 - Math.hypot(x, y) / radius;
          if (strength <= 0) continue;

          const beam = 0.85 + 0.15 * Math.cos(Math.atan2(y, x) * BEAMS);
          const level = Math.floor(
            strength * beam * bottomFade * topFade * LIGHT_COLORS.length +
              ditherThreshold(column, row),
          );
          if (level < 1) continue;
          context.fillStyle =
            LIGHT_COLORS[Math.min(level, LIGHT_COLORS.length) - 1];
          context.fillRect(column, row, 1, 1);
        }
      }
    };

    // Each canvas pixel is one square on screen.
    const resize = () => {
      canvas.width = Math.ceil(area.clientWidth / CELL_SIZE);
      canvas.height = Math.ceil(area.clientHeight / CELL_SIZE);
      canvas.style.width = `${canvas.width * CELL_SIZE}px`;
      canvas.style.height = `${canvas.height * CELL_SIZE}px`;
      paint();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(area);
    const stop = progress.on("change", paint);
    return () => {
      resizeObserver.disconnect();
      stop();
    };
  }, [progress, isMotionReduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[170%]"
    >
      <canvas
        ref={canvasRef}
        className="max-w-none [image-rendering:pixelated]"
      />
    </div>
  );
}
