import { fitCanvas } from "./dither";

// The waves move slowly, so more frames would not look smoother.
const FRAMES_PER_SECOND = 15;

/** Draws the picture for a moment in time, in seconds. */
export type Painter = (seconds: number) => void;

/**
 * Keeps a canvas moving while it is on screen, and returns a function that
 * stops it. `createPainter` runs again when the canvas or one of the `watched`
 * elements changes size. With reduced motion the picture stands still.
 */
export function startDitherLoop(
  canvas: HTMLCanvasElement,
  createPainter: (
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
  ) => Painter,
  watched: HTMLElement[] = [],
) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paint: Painter | undefined;
  let frame = 0;
  let lastPaint = 0;
  let isOnScreen = false;

  // A fixed moment gives a still wave when motion is reduced.
  const paintNow = () =>
    paint?.(reducedMotion.matches ? 0 : performance.now() / 1000);

  const loop = (now: number) => {
    if (now - lastPaint >= 1000 / FRAMES_PER_SECOND) {
      lastPaint = now;
      paintNow();
    }
    frame = requestAnimationFrame(loop);
  };

  const startOrStop = () => {
    cancelAnimationFrame(frame);
    if (isOnScreen && !reducedMotion.matches) {
      frame = requestAnimationFrame(loop);
    } else {
      paintNow();
    }
  };

  const resizeObserver = new ResizeObserver(() => {
    fitCanvas(canvas, context);
    paint = createPainter(context, canvas.clientWidth, canvas.clientHeight);
    paintNow();
  });
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    isOnScreen = entry.isIntersecting;
    startOrStop();
  });

  resizeObserver.observe(canvas);
  for (const element of watched) resizeObserver.observe(element);
  visibilityObserver.observe(canvas);
  reducedMotion.addEventListener("change", startOrStop);

  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    reducedMotion.removeEventListener("change", startOrStop);
  };
}
