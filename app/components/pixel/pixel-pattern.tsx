import "../css/pixel-pattern.css";

const variants = {
  /** Thin diagonal lines in both directions on dark maroon. */
  grid: "pixel-pattern-grid",
  /** Small crosses on dark maroon. */
  crosses: "pixel-pattern-crosses",
  /** Outlines like the keys of a calculator on dark maroon. */
  keys: "pixel-pattern-keys",
  /** Wide diagonal stripes on red. */
  stripes: "pixel-pattern-stripes",
  /** Lines that go up and down on orange. */
  zigzag: "pixel-pattern-zigzag",
};

type PixelPatternProps = { variant: keyof typeof variants };

/** A background that stays in place on the screen, for a section with a position. */
export function PixelPattern({ variant }: PixelPatternProps) {
  return (
    <div aria-hidden="true" className={`pixel-pattern ${variants[variant]}`}>
      <div>
        <div className="pixel-pattern-lines" />
      </div>
    </div>
  );
}
