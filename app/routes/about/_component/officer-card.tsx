import { motion, type MotionValue, useSpring } from "motion/react";
import { type PointerEvent, type Ref, useId, useRef, useState } from "react";

import { squarePath } from "~/components/pixel/dither";
import {
  prefersReducedMotion,
  usePixelLight,
} from "~/components/pixel/pixel-light";
import { PixelLightCanvas } from "~/components/pixel/pixel-light-canvas";
import { PixelShadow } from "~/components/pixel/pixel-shadow";
import { useDismiss } from "~/components/ui/use-dismiss";
import { about } from "~/data/content";
import type { Officer } from "~/data/officers";

const { labels } = about.structure;

/** Room to keep free at the top of the screen, for the floating bar. */
const TOP_ROOM = 96;
/** Space between the pointer and the details, and around them on screen. */
const POINTER_GAP = 20;
const SCREEN_GAP = 12;

/** How quickly the details follow the pointer. */
const followSpring = { stiffness: 700, damping: 45, mass: 0.6 };

/** Where the details show: next to the pointer, or attached to the card. */
type Placement = "pointer" | "above" | "below";

/**
 * An officer's role and name. On hover, more about them follows the pointer.
 * Without a mouse, a tap or key press shows it above or below the card.
 */
export function OfficerCard({ officer }: { officer: Officer }) {
  const [isOpen, setIsOpen] = useState(false);
  const [placement, setPlacement] = useState<Placement>("above");
  const ref = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const detailsId = useId();
  // Distance from the corner of the card.
  const x = useSpring(0, followSpring);
  const y = useSpring(0, followSpring);
  const { canvasRef, moveLight, turnOff } = usePixelLight({
    colors: ["#ffedd0", "#fdd08f", "#faae40"],
    pixelSize: 8,
    radius: 160,
  });

  function followPointer(event: PointerEvent) {
    const card = ref.current?.getBoundingClientRect();
    const details = detailsRef.current;
    if (event.pointerType !== "mouse" || !card || !details) return;

    const { offsetWidth: width, offsetHeight: height } = details;
    const lastLeft = document.documentElement.clientWidth - width - SCREEN_GAP;
    const lastTop = window.innerHeight - height - SCREEN_GAP;
    // Goes to the other side of the pointer where the screen ends.
    const right = event.clientX + POINTER_GAP;
    const left =
      right <= lastLeft ? right : event.clientX - POINTER_GAP - width;
    const top = Math.min(event.clientY + POINTER_GAP, lastTop);
    const nextX = Math.max(SCREEN_GAP, left) - card.left;
    const nextY = Math.max(SCREEN_GAP, top) - card.top;

    const isFollowing = isOpen && placement === "pointer";
    if (isFollowing && !prefersReducedMotion()) {
      x.set(nextX);
      y.set(nextY);
    } else {
      x.jump(nextX);
      y.jump(nextY);
    }
    if (!isFollowing) {
      setPlacement("pointer");
      setIsOpen(true);
    }
  }

  function openAtCard() {
    const card = ref.current?.getBoundingClientRect();
    const height = detailsRef.current?.offsetHeight ?? 0;
    if (!card) return;

    const roomAbove = card.top - TOP_ROOM;
    const roomBelow = window.innerHeight - card.bottom;
    const isBelow = roomAbove < height && roomBelow > roomAbove;
    x.jump(0);
    y.jump(0);
    setPlacement(isBelow ? "below" : "above");
    setIsOpen(true);
  }

  useDismiss(ref, isOpen, () => setIsOpen(false));

  return (
    <div
      ref={ref}
      onPointerEnter={followPointer}
      onPointerMove={followPointer}
      onPointerLeave={(event: PointerEvent) => {
        if (event.pointerType === "mouse") setIsOpen(false);
      }}
      // Above the other cards while it is open.
      className={`relative h-full ${isOpen ? "z-10" : ""}`}
    >
      <PixelShadow />
      <div
        onPointerEnter={moveLight}
        onPointerMove={moveLight}
        onPointerLeave={turnOff}
        className="pixel-corners relative flex h-full flex-col items-center justify-center bg-white px-5 py-7 text-center"
      >
        <PixelLightCanvas ref={canvasRef} />
        <p className="relative font-mono text-lg text-balance text-[#990a0d]">
          {officer.role}
        </p>
        <h4 className="mt-2 font-title text-xl leading-tight text-balance text-[#18181b] md:text-2xl">
          {/* Covers the whole card, so all of it can be tapped. */}
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={detailsId}
            onClick={({ nativeEvent }) => {
              // A mouse has already opened it by hovering.
              const { pointerType } = nativeEvent as globalThis.PointerEvent;
              if (pointerType === "mouse") return;
              if (isOpen) setIsOpen(false);
              else openAtCard();
            }}
            className="cursor-pointer outline-none after:absolute after:inset-0 after:-outline-offset-8 after:outline-accent focus-visible:after:outline-2"
          >
            <span className="relative">{officer.name}</span>
          </button>
        </h4>
      </div>
      <Details
        ref={detailsRef}
        id={detailsId}
        officer={officer}
        isOpen={isOpen}
        placement={placement}
        x={x}
        y={y}
      />
    </div>
  );
}

type DetailsProps = {
  ref: Ref<HTMLDivElement>;
  id: string;
  officer: Officer;
  isOpen: boolean;
  placement: Placement;
  x: MotionValue<number>;
  y: MotionValue<number>;
};

const placements = {
  pointer: "pointer-events-none top-0 left-0",
  // The padding is room for the triangle.
  above: "bottom-full left-1/2 -translate-x-1/2 pb-4",
  below: "top-full left-1/2 -translate-x-1/2 pt-4",
};

/** Opens in steps, from the side of the card or the pointer. */
function Details({
  ref,
  id,
  officer,
  isOpen,
  placement,
  x,
  y,
}: DetailsProps) {
  const rows = [
    { label: labels.yearLevel, text: officer.yearLevel },
    { label: labels.hobbies, text: officer.hobbies.join(", ") },
    { label: labels.future, text: officer.future },
    { label: labels.motto, text: <q>{officer.motto}</q> },
  ];
  const closed =
    placement === "above"
      ? "[clip-path:inset(100%_-8px_-8px)]"
      : "[clip-path:inset(0_-8px_100%)]";

  return (
    <motion.div
      ref={ref}
      id={id}
      style={{ x, y }}
      className={`absolute w-[min(19rem,100vw-2rem)] transition-[clip-path,visibility] duration-200 ease-[steps(8)] motion-reduce:transition-none ${placements[placement]} ${
        isOpen ? "[clip-path:inset(0_-8px_-8px)]" : `invisible ${closed}`
      }`}
    >
      <div className="relative">
        <PixelShadow />
        <dl className="pixel-corners relative divide-y-4 divide-[#4a1512] bg-[#2a0b09] px-6 py-2 text-left text-white">
          {rows.map(({ label, text }) => (
            <div key={label} className="py-2">
              <dt className="font-mono text-sm tracking-widest text-[#faae40] uppercase">
                {label}
              </dt>
              <dd className="text-base leading-snug">{text}</dd>
            </div>
          ))}
        </dl>
        {placement !== "pointer" && <Triangle isBelow={placement === "below"} />}
      </div>
    </motion.div>
  );
}

/** A small stepped triangle that points at the card. */
function Triangle({ isBelow }: { isBelow: boolean }) {
  const path = [0, 1, 2]
    .flatMap((y) =>
      Array.from({ length: 6 - y * 2 }, (_, x) => squarePath(x + y, y)),
    )
    .join("");

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 6 3"
      width="24"
      fill="#2a0b09"
      shapeRendering="crispEdges"
      className={`absolute left-1/2 -translate-x-1/2 ${
        isBelow ? "bottom-full rotate-180" : "top-full"
      }`}
    >
      <path d={path} />
    </svg>
  );
}
