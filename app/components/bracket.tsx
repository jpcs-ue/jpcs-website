type BracketProps = {
  isClosing?: boolean;
  /** Sets the height and the space beside it. The color is the text color. */
  className?: string;
};

/** A "<" or ">" in pixels, because the title font has neither. */
export function Bracket({ isClosing = false, className = "" }: BracketProps) {
  return (
    <svg
      data-fade-pointer
      viewBox="0 0 5 7"
      fill="currentColor"
      shapeRendering="crispEdges"
      className={`${className} ${isClosing ? "-scale-x-100" : ""}`}
    >
      {[3, 2, 1, 0, 1, 2, 3].map((x, y) => (
        <rect key={y} x={x} y={y} width="2" height="1" />
      ))}
    </svg>
  );
}
