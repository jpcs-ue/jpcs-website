import { ditherThreshold } from "~/components/dither";

/** Size of one pixel of the line on screen. */
const PIXEL_SIZE = 8;
/** How far the light trail behind each card reaches, in radians. */
const TRAIL_LENGTH = 1.3;
const LINE_COLOR = "#be1e2d";
const TRAIL_COLOR = "#ffe14d";

type Orbit = { width: number; height: number; radiusX: number; radiusY: number };

/**
 * Prepares a canvas for an ellipse of pixels around its middle, and returns a
 * function that draws it with a trail behind each angle. Angle 0 is in front,
 * where the line is thicker.
 */
export function createOrbitPath(
  canvas: HTMLCanvasElement,
  { width, height, radiusX, radiusY }: Orbit,
) {
  // Each canvas pixel is one square on screen.
  canvas.width = Math.ceil(width / PIXEL_SIZE);
  canvas.height = Math.ceil(height / PIXEL_SIZE);
  canvas.style.width = `${canvas.width * PIXEL_SIZE}px`;
  canvas.style.height = `${canvas.height * PIXEL_SIZE}px`;

  const context = canvas.getContext("2d");
  const cells = new Map<string, { x: number; y: number; angle: number }>();
  const steps = Math.ceil(((radiusX + radiusY) * 8) / PIXEL_SIZE);
  for (let step = 0; step < steps; step++) {
    const angle = (step / steps) * Math.PI * 2;
    const depth = Math.cos(angle);
    const x = Math.floor((width / 2 - Math.sin(angle) * radiusX) / PIXEL_SIZE);
    const y = Math.floor((height / 2 + depth * radiusY) / PIXEL_SIZE);
    cells.set(`${x},${y}`, { x, y, angle });
    if (depth > 0) cells.set(`${x},${y + 1}`, { x, y: y + 1, angle });
  }

  return (cardAngles: number[]) => {
    if (!context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    for (const { x, y, angle } of cells.values()) {
      const behind = Math.min(
        ...cardAngles.map((cardAngle) => positiveAngle(cardAngle - angle)),
      );
      // The trail breaks up into fewer pixels towards its end.
      const isLit = 1 - behind / TRAIL_LENGTH > ditherThreshold(x, y);
      context.fillStyle = isLit ? TRAIL_COLOR : LINE_COLOR;
      context.fillRect(x, y, 1, 1);
    }
  };
}

/** The same angle, from 0 up to a full circle. */
function positiveAngle(angle: number) {
  const circle = Math.PI * 2;
  return ((angle % circle) + circle) % circle;
}
