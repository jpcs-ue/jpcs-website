import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import { Link, type LinkProps } from "react-router";

import { ditherColors } from "./dither";
import { prefersReducedMotion, usePixelLight } from "./pixel-light";
import { HIDDEN, pixelPaths } from "./pixel-transition";

/** Size of one pixel. The slanted sides move in by one at each step. */
const PIXEL_SIZE = 4;
const STEPS = 6;

/** How long the label takes to turn into the arrow. */
const ARROW_SECONDS = 0.45;
/** Each # is one pixel of the arrow. */
const ARROW = [
  "..........##....",
  "...........##...",
  "............##..",
  "################",
  "............##..",
  "...........##...",
  "..........##....",
];

const variants = {
  primary: {
    shadow: "text-[#8a070a]",
    fill: "bg-brand group-hover:bg-brand-hover",
    // The outline keeps white letters readable where the light is bright.
    label:
      "text-on-brand [-webkit-text-stroke:4px_#8a070a] [paint-order:stroke_fill]",
    // From weak to strong light.
    lightColors: ["#be1e2d", ditherColors.medium, ditherColors.light],
  },
  accent: {
    shadow: "text-brand",
    fill: "bg-[#f05a28] group-hover:bg-[#e54e1c]",
    label:
      "text-on-brand [-webkit-text-stroke:4px_#8a070a] [paint-order:stroke_fill]",
    lightColors: [ditherColors.light, "#fdc65f", "#ffe14d"],
  },
  secondary: {
    shadow: "text-brand",
    fill: "bg-white",
    label: "text-[#18181b]",
    lightColors: ["#ffedd0", "#fdd08f", ditherColors.light],
  },
};

/** Every other pixel in the text color, for the shadow. */
const CHECKERBOARD = `repeating-conic-gradient(currentColor 0 25%, transparent 0 50%) 0 0 / ${PIXEL_SIZE * 2}px ${PIXEL_SIZE * 2}px`;

const SLANTED_SHAPE = slantedShape();

type PixelButtonProps = Omit<LinkProps, "className" | "children"> & {
  children: string;
  variant?: keyof typeof variants;
  /** Turns the label into an arrow on hover. */
  hasArrow?: boolean;
};

/** A slanted link with stepped sides. On hover, the pointer lights its pixels. */
export function PixelButton({
  variant = "primary",
  hasArrow = false,
  children,
  ...props
}: PixelButtonProps) {
  const { shadow, fill, label, lightColors } = variants[variant];
  const { canvasRef, moveLight, turnOff, lightCenter } = usePixelLight({
    colors: lightColors,
    pixelSize: PIXEL_SIZE,
    radius: 80,
  });
  const { labelRef, arrowRef, pixelsRef, showArrow, showLabel } = useArrowSwap();

  return (
    <Link
      {...props}
      onPointerEnter={(event) => {
        moveLight(event);
        showArrow();
      }}
      onPointerMove={moveLight}
      onPointerLeave={() => {
        turnOff();
        showLabel();
      }}
      onFocus={(event) => {
        if (!event.currentTarget.matches(":focus-visible")) return;
        lightCenter();
        showArrow();
      }}
      onBlur={() => {
        turnOff();
        showLabel();
      }}
      className="group relative isolate inline-flex min-h-14 items-center justify-center px-6 font-mono text-xl sm:px-9 active:translate-y-0.5"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-0 transition-[translate,opacity] duration-150 ease-[steps(2)] group-hover:translate-2 group-hover:opacity-100 group-focus-visible:translate-2 group-focus-visible:opacity-100 motion-reduce:transition-none ${shadow}`}
        style={{ clipPath: SLANTED_SHAPE, background: CHECKERBOARD }}
      />
      <span
        aria-hidden="true"
        className={`absolute inset-0 overflow-hidden transition-colors ${fill}`}
        style={{ clipPath: SLANTED_SHAPE }}
      >
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 max-w-none [image-rendering:pixelated]"
        />
      </span>
      {/* The padding leaves room for the outline of the letters. */}
      <span className="relative -m-1 grid place-items-stretch *:[grid-area:1/1]">
        <span ref={labelRef} className={`p-1 ${label}`}>
          {children}
        </span>
        {hasArrow && (
          <>
            <span
              ref={arrowRef}
              aria-hidden="true"
              className={`flex items-center justify-center ${label}`}
              style={{ clipPath: HIDDEN }}
            >
              <PixelArrow />
            </span>
            <span
              ref={pixelsRef}
              aria-hidden="true"
              className="bg-[#faae40]"
              style={{ clipPath: HIDDEN }}
            />
          </>
        )}
      </span>
    </Link>
  );
}

function PixelArrow() {
  const path = ARROW.flatMap((line, y) =>
    Array.from(line, (pixel, x) => (pixel === "#" ? `M${x} ${y}h1v1h-1z` : "")),
  ).join("");

  return (
    <svg
      viewBox={`0 0 ${ARROW[0].length} ${ARROW.length}`}
      width={ARROW[0].length * PIXEL_SIZE}
      className="overflow-visible [-webkit-text-stroke:0]"
      shapeRendering="crispEdges"
    >
      {/* Outlined like the letters. The stroke is drawn behind the fill. */}
      <path
        d={path}
        fill="currentColor"
        stroke="#8a070a"
        strokeWidth="1"
        paintOrder="stroke"
      />
    </svg>
  );
}

/** Breaks the label into pixels that form the arrow, and back again. */
function useArrowSwap() {
  const labelRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const pixelsRef = useRef<HTMLSpanElement>(null);
  // 0 shows the label, 1 the arrow.
  const progress = useRef(0);
  const animation = useRef<ReturnType<typeof animate>>(undefined);

  useEffect(() => () => animation.current?.stop(), []);

  function draw(value: number) {
    const label = labelRef.current;
    const arrow = arrowRef.current;
    const pixels = pixelsRef.current;
    if (!label || !arrow || !pixels) return;

    progress.current = value;
    const paths = pixelPaths(label.offsetWidth, label.offsetHeight, value, 1);
    label.style.clipPath = value === 0 ? "none" : paths.before;
    arrow.style.clipPath = value === 1 ? "none" : paths.after;
    pixels.style.clipPath = paths.pixels;
  }

  // Starts from the current state, so leaving halfway simply turns back.
  function change(target: number) {
    animation.current?.stop();
    if (!arrowRef.current || progress.current === target) return;
    if (prefersReducedMotion()) {
      draw(target);
      return;
    }
    animation.current = animate(progress.current, target, {
      duration: ARROW_SECONDS * Math.abs(target - progress.current),
      ease: "linear",
      onUpdate: draw,
    });
  }

  return {
    labelRef,
    arrowRef,
    pixelsRef,
    showArrow: () => change(1),
    showLabel: () => change(0),
  };
}

/** A parallelogram with stairs for sides. */
function slantedShape() {
  const left: string[] = [];
  const right: string[] = [];

  for (let step = 0; step < STEPS; step++) {
    const top = `${(step / STEPS) * 100}%`;
    const bottom = `${((step + 1) / STEPS) * 100}%`;
    // The bottom left and top right corners stick out.
    const leftX = `${(STEPS - 1 - step) * PIXEL_SIZE}px`;
    const rightX = `calc(100% - ${step * PIXEL_SIZE}px)`;

    left.push(`${leftX} ${top}`, `${leftX} ${bottom}`);
    right.push(`${rightX} ${top}`, `${rightX} ${bottom}`);
  }

  return `polygon(${[...left, ...right.reverse()].join(", ")})`;
}
