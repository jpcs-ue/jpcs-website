import type { ReactNode } from "react";

import "../css/pixel-corners.css";
import { usePixelLight } from "./pixel-light";
import { PixelLightCanvas } from "./pixel-light-canvas";
import { PixelShadow } from "./pixel-shadow";

type PixelCardProps = {
  children: ReactNode;
  /** Sets the colors, and the space around the content. */
  className: string;
  /** Light that follows the pointer, from weak to strong. */
  lightColors: string[];
};

/**
 * A card with stepped corners. The pointer lights its pixels and pushes those
 * of a PixelDrawing inside. Content needs a position to stay above the light.
 */
export function PixelCard({ children, className, lightColors }: PixelCardProps) {
  const { canvasRef, moveLight, turnOff } = usePixelLight({
    colors: lightColors,
    pixelSize: 8,
    radius: 260,
  });

  return (
    <div className="relative h-full">
      <PixelShadow />
      <div
        data-pixel-hover
        onPointerEnter={moveLight}
        onPointerMove={moveLight}
        onPointerLeave={turnOff}
        className={`pixel-corners relative h-full ${className}`}
      >
        <PixelLightCanvas ref={canvasRef} />
        {children}
      </div>
    </div>
  );
}
