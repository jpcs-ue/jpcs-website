import type { ReactNode } from "react";

import { ditherThreshold } from "~/components/dither";

const COLUMNS = 48;
const ROWS = 30;
/** Height of the folder compared to its width. */
export const FOLDER_RATIO = ROWS / COLUMNS;
/** Widths that are a multiple of this keep all pixels the same size. */
export const FOLDER_COLUMNS = COLUMNS;

const BACK_WIDTH = 40;
const TAB = { width: 14, rows: 3 };
const FRONT = {
  open: { top: 10, width: 41, slant: 0.35 },
  closed: { top: 5, width: BACK_WIDTH, slant: 0 },
};
/** Middle of the closed folder, as a part of the width of the drawing. */
export const FOLDER_CENTER = BACK_WIDTH / 2 / COLUMNS;
/** From the top of the front to the bottom, blended by dithering. */
const FRONT_COLORS = ["#ffe14d", "#faae40", "#f05a28"];

const CLOSE_STEPS = 10;

const square = (x: number, y: number) => `M${x} ${y}h1v1h-1z`;

/** The back with its tab, and paper in front of it. Things inside the folder go in front of this. */
export function FolderBack({ className }: { className?: string }) {
  return (
    <Drawing className={className}>
      <path
        fill="#be1e2d"
        d={`M0 0H${TAB.width}V${TAB.rows}H${BACK_WIDTH}V${ROWS}H0Z`}
      />
      <path fill="#ffffff" d={`M1 4H${BACK_WIDTH - 1}V${ROWS - 1}H1Z`} />
    </Drawing>
  );
}

/** The front as one path per color. It leans right while it is open. */
function drawFront(closed: number) {
  const { open, closed: shut } = FRONT;
  const mix = (from: number, to: number) => from + (to - from) * closed;
  const top = Math.round(mix(open.top, shut.top));
  const width = Math.round(mix(open.width, shut.width));
  const slant = mix(open.slant, shut.slant);

  const paths = FRONT_COLORS.map(() => "");
  for (let y = top; y < ROWS; y++) {
    const left = Math.floor((ROWS - 1 - y) * slant);
    const depth = (y - top) / (ROWS - 1 - top);
    for (let x = left; x < left + width; x++) {
      const shade =
        depth * (FRONT_COLORS.length - 1) + ditherThreshold(x, y) - 0.5;
      const color = Math.round(shade);
      paths[Math.min(Math.max(color, 0), FRONT_COLORS.length - 1)] += square(x, y);
    }
  }
  return paths;
}

const openFront = drawFront(0);

/** Redraws a FolderFront. `closed` goes from 0 to 1, in a few visible steps. */
export function closeFront(front: SVGElement, closed: number) {
  const step = String(Math.round(closed * CLOSE_STEPS));
  if ((front.dataset.step ?? "0") === step) return;

  front.dataset.step = step;
  drawFront(Number(step) / CLOSE_STEPS).forEach((path, index) => {
    front.children[index].setAttribute("d", path);
  });
}

/** The front, which covers the lower part of what is inside. */
export function FolderFront({ className }: { className?: string }) {
  return (
    <Drawing className={className}>
      {openFront.map((path, index) => (
        <path key={FRONT_COLORS[index]} fill={FRONT_COLORS[index]} d={path} />
      ))}
    </Drawing>
  );
}

type DrawingProps = { className?: string; children: ReactNode };

function Drawing({ className, children }: DrawingProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${COLUMNS} ${ROWS}`}
      shapeRendering="crispEdges"
      className={className}
    >
      {children}
    </svg>
  );
}
