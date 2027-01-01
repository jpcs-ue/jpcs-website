import type { CSSProperties } from "react";

import "../css/highlight-text.css";

/** Lines of text that get selected when the "group" around them is hovered. */
export function HighlightText({ lines }: { lines: string[] }) {
  return (
    <span>
      {lines.map((line, index) => (
        <span
          key={line}
          className="highlight-text"
          style={{ "--line": index } as CSSProperties}
        >
          {/* The space separates the lines for screen readers. */}
          {line}{" "}
        </span>
      ))}
    </span>
  );
}
