import { useEffect, useRef, type PointerEvent } from "react";

import { fitPixelCanvas, lightColor, noise } from "./dither";

/** How quickly the light follows the pointer and fades. Higher is faster. */
const LIGHT_SPEED = 12;

type PixelLightOptions = {
  /** From weak to strong light. */
  colors: string[];
  /** Size of one square on screen. */
  pixelSize: number;
  /** How far the light reaches from the pointer, in pixels on screen. */
  radius: number;
};

/**
 * A dithered light that follows the pointer, for a canvas that fills its
 * parent. Each canvas pixel is one square.
 */
export function usePixelLight({ colors, pixelSize, radius }: PixelLightOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const light = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, power: 0, isOn: false });
  const frame = useRef(0);
  const lastTime = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function paint(time: number) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const { x, y, targetX, targetY, power, isOn } = light.current;
    const seconds = Math.min((time - lastTime.current) / 1000, 0.1);
    lastTime.current = time;
    const follow = prefersReducedMotion() ? 1 : 1 - Math.exp(-LIGHT_SPEED * seconds);
    light.current.x = x + (targetX - x) * follow;
    light.current.y = y + (targetY - y) * follow;
    light.current.power = power + (Number(isOn) - power) * follow;

    context.clearRect(0, 0, canvas.width, canvas.height);
    if (!isOn && light.current.power < 0.02) {
      light.current.power = 0;
      frame.current = 0;
      return;
    }

    for (let row = 0; row < canvas.height; row++) {
      for (let column = 0; column < canvas.width; column++) {
        const toLightX = light.current.x - (column + 0.5) * pixelSize;
        const toLightY = light.current.y - (row + 0.5) * pixelSize;
        const distance = Math.hypot(toLightX, toLightY);
        const reach = 1 - distance / radius;
        if (reach <= 0) continue;

        // Each square is tilted its own way, so it is brighter when it faces
        // the light. That makes the surface sparkle as the pointer moves.
        const tilt = noise(column, row, 1) * Math.PI * 2;
        const facing =
          (Math.cos(tilt) * toLightX + Math.sin(tilt) * toLightY) /
          Math.max(distance, 1);
        const brightness = reach * (1 + facing * 0.35) * light.current.power;

        const color = lightColor(colors, brightness, column, row);
        if (!color) continue;
        context.fillStyle = color;
        context.fillRect(column, row, 1, 1);
      }
    }

    // Once the light has reached the pointer, the picture stays the same.
    const isSettled =
      isOn &&
      light.current.power > 0.99 &&
      Math.hypot(targetX - light.current.x, targetY - light.current.y) < 0.5;
    frame.current =
      isSettled || prefersReducedMotion() ? 0 : requestAnimationFrame(paint);
  }

  function start() {
    if (frame.current !== 0) return;
    lastTime.current = performance.now();
    frame.current = requestAnimationFrame(paint);
  }

  /** Without a pointer position, the light goes to the center. */
  function turnOn(pointer?: { clientX: number; clientY: number }) {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const { clientWidth: width, clientHeight: height } = parent;
    const box = parent.getBoundingClientRect();
    const x = pointer ? pointer.clientX - box.left - parent.clientLeft : width / 2;
    const y = pointer ? pointer.clientY - box.top - parent.clientTop : height / 2;

    fitPixelCanvas(canvas, width, height, pixelSize);

    // A light that was off starts at the pointer instead of gliding there.
    if (light.current.power === 0) Object.assign(light.current, { x, y });
    Object.assign(light.current, { targetX: x, targetY: y, isOn: true });
    start();
  }

  return {
    canvasRef,
    moveLight: (event: PointerEvent<HTMLElement>) => turnOn(event),
    lightCenter: () => turnOn(),
    turnOff() {
      light.current.isOn = false;
      start();
    },
  };
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
