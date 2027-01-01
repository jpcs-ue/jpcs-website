import { fitCanvas, fitPixelCanvas } from "./dither";

// The waves move slowly, so more frames would not look smoother.
const FRAMES_PER_SECOND = 15;

/** Draws the picture for a moment in time, in seconds. */
export type Painter = (seconds: number) => void;

/**
 * Keeps a canvas moving while it is on screen, and returns a function that
 * stops it. `createPainter` runs again when the canvas or one of the `watched`
 * elements changes size. With reduced motion the picture stands still.
 *
 * With `pixelSize`, each canvas pixel is one square of that size on screen, and
 * the canvas covers its parent. That is much faster for pictures without
 * smaller details.
 */
export function startDitherLoop(
  canvas: HTMLCanvasElement,
  createPainter: (
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
  ) => Painter,
  watched: HTMLElement[] = [],
  pixelSize?: number,
) {
  const context = canvas.getContext("2d");
  const area = pixelSize ? canvas.parentElement : canvas;
  if (!context || !area) return;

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
    // The size is 0 when the page is about to change.
    if (area.clientWidth === 0 || area.clientHeight === 0) return;

    if (pixelSize) {
      fitPixelCanvas(canvas, area.clientWidth, area.clientHeight, pixelSize);
      paint = createPainter(context, canvas.width, canvas.height);
    } else {
      fitCanvas(canvas, context);
      paint = createPainter(context, canvas.clientWidth, canvas.clientHeight);
    }
    paintNow();
  });
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    isOnScreen = entry.isIntersecting;
    startOrStop();
  });

  resizeObserver.observe(area);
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
