import type { RefObject } from "react";

/** The canvas for usePixelLight. Put it first in an element with a position. */
export function PixelLightCanvas({
  ref,
}: {
  ref: RefObject<HTMLCanvasElement | null>;
}) {
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute top-0 left-0 size-0 max-w-none [image-rendering:pixelated]"
    />
  );
}
