import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import { Bracket } from "~/components/pixel/bracket";
import { useContentVisible } from "~/components/layout/splash";
import { home } from "~/data/content";

import "../css/hero-title.css";

const { hero } = home;

/** Touch screens cannot hover, so the name opens by itself after this long. */
const TOUCH_OPEN_DELAY_MS = 1400;
/** Marquee speed at rest, in percent of its width per second. */
const BASE_SPEED = 1.2;
/** Scrolling this many pixels per second adds the base speed once more. */
const SCROLL_FOR_DOUBLE_SPEED = 250;
/** The first half repeats in the second, so the loop has no visible seam. */
const COPIES = 4;

/** The short name in code brackets. On hover it opens into the full name. */
export function HeroTitle() {
  const isContentVisible = useContentVisible();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (!isContentVisible || canHover) return;
    const timeout = setTimeout(() => setIsOpen(true), TOUCH_OPEN_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [isContentVisible]);

  return (
    <h1>
      <span className="sr-only">{hero.title}</span>
      <span
        aria-hidden="true"
        data-open={isOpen}
        className="hero-title"
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") setIsOpen(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== "touch") setIsOpen(false);
        }}
      >
        <Bracket className="hero-title-bracket text-brand" />
        <span data-fade-pointer className="hero-title-window">
          <span className="hero-title-short hero-title-text">{hero.shortTitle}/</span>
          <Marquee isRunning={isOpen} />
          <span className="hero-title-static hero-title-text">{hero.title}</span>
        </span>
        <Bracket isClosing className="hero-title-bracket text-brand" />
      </span>
    </h1>
  );
}

/** Moves on its own, faster while scrolling, and backwards on scrolling up. */
function Marquee({ isRunning }: { isRunning: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const direction = useRef(1);
  const isInView = useInView(ref);
  const prefersReducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), {
    damping: 50,
    stiffness: 400,
  });
  const progress = useMotionValue(0);
  const x = useTransform(progress, (value) => `${wrap(-50, 0, value)}%`);

  // Start from the beginning of the name each time.
  useEffect(() => {
    if (isRunning) progress.set(0);
  }, [isRunning, progress]);

  useAnimationFrame((_, delta) => {
    if (!isRunning || !isInView || prefersReducedMotion) return;

    const boost = velocity.get() / SCROLL_FOR_DOUBLE_SPEED;
    // Keep going the same way when scrolling stops.
    if (Math.abs(boost) > 0.1) direction.current = Math.sign(boost);
    const speed = BASE_SPEED * (1 + Math.abs(boost)) * direction.current;
    progress.set(progress.get() - (speed * delta) / 1000);
  });

  return (
    <motion.span ref={ref} style={{ x }} className="hero-title-marquee">
      {Array.from({ length: COPIES }, (_, index) => (
        <span key={index} className="flex shrink-0 items-center">
          <span className="hero-title-text">{hero.title}</span>
          <span className="mx-[0.35em] size-[0.18em] bg-brand" />
        </span>
      ))}
    </motion.span>
  );
}
