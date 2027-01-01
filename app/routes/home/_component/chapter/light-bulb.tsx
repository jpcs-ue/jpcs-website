import type { MotionValue } from "motion/react";

import { noise } from "~/components/pixel/dither";
import { createDrawing, PixelDrawing } from "~/components/pixel/pixel-drawing";

const LINES = [
  "....######....",
  "..##yyyyyy##..",
  ".#yyyyyyyyyy#.",
  "#yyhhyyyyyyyy#",
  "#yhhyyyyyyyyy#",
  "#yhyyyyyyyyyy#",
  "#yyyfyyyyfyyy#",
  "#yyyyfyyfyyyy#",
  ".#yyyfyyfyyy#.",
  ".#yyyffffyyy#.",
  "..#yyyffyyy#..",
  "...#yyffyy#...",
  "...########...",
  "...gggggggg...",
  "...########...",
  "...gggggggg...",
  "....######....",
  ".....####.....",
];
/** The middle of the glass, where the light starts. */
export const BULB_CENTER = { x: 7, y: 6 };

const bulb = createDrawing(
  LINES,
  {
    "#": "#ffffff", // outline
    g: "#d4d4d8", // screw base
    f: "#f05a28", // filament
    y: "#ffe14d", // light in the glass
    h: "#ffffff", // shine
  },
  (type, x, y) => {
    const random = noise(x, y, 1);
    const distance = Math.hypot(x + 0.5 - BULB_CENTER.x, y + 0.5 - BULB_CENTER.y);

    // Once the bulb is drawn, light fills the glass from the middle.
    if (type === "y" || type === "h") {
      return 0.7 + (distance / 8) * 0.2 + random * 0.08;
    }
    // The bulb itself is drawn from the bottom up.
    return 0.02 + (1 - y / LINES.length) * 0.5 + random * 0.1;
  },
);

/** A light bulb drawn pixel by pixel, then lit, as `progress` goes 0 to 1. */
export function LightBulb({ progress }: { progress: MotionValue<number> }) {
  return (
    <PixelDrawing drawing={bulb} progress={progress} className="chapter-bulb" />
  );
}
