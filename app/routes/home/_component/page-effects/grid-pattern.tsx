import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useRef,
} from "react";

import "../css/grid-pattern.css";
import { PointerPixels } from "./pointer-pixels";

// Cells that light up. Columns count from the center, rows from the top.
const cells = [
  { column: -2, row: 2 },
  { column: 3, row: 1 },
  { column: 7, row: 4 },
  { column: 5, row: 9 },
  { column: -9, row: 11 },
  { column: 2, row: 13 },
  { column: 10, row: 7 },
  { column: -3, row: 15 },
  { column: 8, row: 14 },
  { column: -12, row: 5 },
  { column: 1, row: 19 },
  { column: -7, row: 21 },
  { column: 6, row: 23 },
  { column: -1, row: 26 },
];

/** A square grid behind its content, with effects that follow the pointer. */
export function GridPattern({ children }: { children: ReactNode }) {
  const lightRef = useRef<HTMLDivElement>(null);

  function moveLight(event: PointerEvent<HTMLDivElement>) {
    const light = lightRef.current;
    if (!light) return;

    const grid = event.currentTarget.getBoundingClientRect();
    const left = event.clientX - grid.left - light.offsetWidth / 2;
    const top = event.clientY - grid.top - light.offsetHeight / 2;
    light.style.transform = `translate(${left}px, ${top}px)`;
    // Shift the lines the other way, so they stay on top of the grid's lines.
    light.style.backgroundPosition = `${grid.width / 2 - 24 - left}px ${-top}px`;
  }

  return (
    <div className="grid-pattern" onPointerMove={moveLight}>
      <div className="grid-pattern-lines" aria-hidden="true">
        {cells.map(({ column, row }, index) => (
          <span
            key={`${column}-${row}`}
            className={`grid-pattern-cell ${index % 2 ? "bg-accent" : "bg-brand"}`}
            style={
              {
                "--column": column,
                "--row": row,
                "--delay": `${(index * 1.7) % 6}s`,
              } as CSSProperties
            }
          />
        ))}
        <div ref={lightRef} className="grid-pattern-light" />
      </div>
      <PointerPixels />
      {children}
    </div>
  );
}
