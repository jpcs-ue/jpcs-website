import { squarePath } from "./dither";

type PixelIconProps = {
  /** Each # is one pixel. */
  lines: string[];
  /** Size of one pixel on screen. */
  pixelSize: number;
};

/** An icon in the text color, for a link or button that has its own label. */
export function PixelIcon({ lines, pixelSize }: PixelIconProps) {
  const path = lines
    .flatMap((line, y) =>
      Array.from(line, (pixel, x) => (pixel === "#" ? squarePath(x, y) : "")),
    )
    .join("");

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${lines[0].length} ${lines.length}`}
      width={lines[0].length * pixelSize}
      fill="currentColor"
      shapeRendering="crispEdges"
    >
      <path d={path} />
    </svg>
  );
}
