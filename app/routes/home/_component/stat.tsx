import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef } from "react";

import { usePixelLight } from "~/components/pixel-light";
import type { Stat as StatContent } from "~/data/content";

import { createDrawing, PixelDrawing } from "./pixel-drawing";

const COUNT_SECONDS = 1.4;

const styles = {
  members: {
    border: "border-[#f05a28]",
    drawing: createDrawing(
      [
        "........####........",
        ".......######.......",
        "..ss...######...ss..",
        ".ssss..######..ssss.",
        ".ssss...####...ssss.",
        "..ss.....##.....ss..",
        "......oooooooo......",
        ".sss.oooooooooo.sss.",
        "ssss.oooooooooo.ssss",
        "ssss.oooooooooo.ssss",
        "ssss.oooooooooo.ssss",
        "ssss.oooooooooo.ssss",
        "ssss.oooooooooo.ssss",
      ],
      { "#": "#ffffff", s: "#d4d4d8", o: "#faae40" },
    ),
  },
  calendar: {
    border: "border-[#ffe14d]",
    drawing: createDrawing(
      [
        "....gg........gg....",
        "..yyggyyyyyyyyggyy..",
        "..yyggyyyyyyyyggyy..",
        "..yyyyyyyyyyyyyyyy..",
        "..################..",
        "..#dd##dd##dd##dd#..",
        "..#dd##dd##dd##dd#..",
        "..################..",
        "..#dd##oo##dd##dd#..",
        "..#dd##oo##dd##dd#..",
        "..################..",
        "..#dd##dd##oo##dd#..",
        "..#dd##dd##oo##dd#..",
        "..################..",
      ],
      {
        "#": "#ffffff",
        g: "#a1a1aa",
        y: "#ffe14d",
        d: "#d4d4d8",
        o: "#f05a28",
      },
    ),
  },
};

/**
 * A number with a drawing. The first time it is on screen, the number counts
 * up while the drawing appears. The pointer lights the card's pixels.
 */
export function Stat({ value, suffix, label, drawing }: StatContent) {
  const style = styles[drawing];
  const numberRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(numberRef, { once: true });
  const prefersReducedMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const { canvasRef, moveLight, turnOff } = usePixelLight({
    colors: ["#be1e2d", "#d63a2b", "#f05a28"],
    pixelSize: 8,
    radius: 200,
  });

  useEffect(() => {
    const element = numberRef.current;
    if (!element || !isInView || prefersReducedMotion) return;

    element.textContent = "0";
    const animation = animate(progress, 1, {
      duration: COUNT_SECONDS,
      ease: "easeOut",
      onUpdate: (part) => {
        element.textContent = String(Math.round(part * value));
      },
    });
    return () => {
      animation.stop();
      element.textContent = String(value);
    };
  }, [isInView, prefersReducedMotion, progress, value]);

  return (
    <div className="@container">
      <div
        data-pixel-hover
        onPointerEnter={moveLight}
        onPointerMove={moveLight}
        onPointerLeave={turnOff}
        className={`relative flex items-center justify-between gap-4 overflow-hidden border-l-8 bg-brand-hover p-6 md:p-10 ${style.border}`}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute top-0 left-0 size-0 max-w-none [image-rendering:pixelated]"
        />
        {/* The outline keeps the text readable where the light is bright. */}
        <p className="relative [-webkit-text-stroke:4px_#8a070a] [paint-order:stroke_fill]">
          <span className="block font-title text-6xl md:text-7xl lg:text-8xl">
            <span ref={numberRef}>{value}</span>
            {suffix}
          </span>
          <span className="mt-2 block font-mono text-lg tracking-widest uppercase md:text-xl">
            {label}
          </span>
        </p>
        <PixelDrawing
          drawing={style.drawing}
          progress={progress}
          className="stat-drawing relative shrink-0"
        />
      </div>
    </div>
  );
}
