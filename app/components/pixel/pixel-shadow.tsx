import "../css/pixel-corners.css";

/** A checkered shadow for a card. Goes before the card, in the same parent. */
export function PixelShadow() {
  return (
    <div
      aria-hidden="true"
      className="pixel-corners pixel-shadow absolute inset-0 translate-2 text-[#8a070a]"
    />
  );
}
