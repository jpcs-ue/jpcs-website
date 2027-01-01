import { animate } from "motion/react";
import { useLayoutEffect, useRef } from "react";

import { Halftone } from "~/components/pixel/halftone";
import { prefersReducedMotion } from "~/components/pixel/pixel-light";
import { HIDDEN, pixelPaths } from "~/components/pixel/pixel-transition";
import { Reveal } from "~/components/ui/reveal";

import { useContentVisible } from "./splash";

const TITLE_SECONDS = 1.1;
/** Size of the squares that build the title. */
const TITLE_PIXEL_SIZE = 12;

type PageOpeningProps = {
  title: string;
  description: string;
  /** Leaves room for the start of the section below on the first screen. */
  isShort?: boolean;
};

/**
 * The page title on dots that turn into the section below, which needs a dark
 * maroon background.
 */
export function PageOpening({
  title,
  description,
  isShort = false,
}: PageOpeningProps) {
  const { titleRef, pixelsRef } = usePixelEntrance();

  return (
    // data-red-section gives the pointer pixels a dark color here.
    <section
      data-red-section
      aria-labelledby="page-heading"
      className={`relative flex items-center justify-center px-4 text-center ${
        isShort
          ? "min-h-[max(26rem,calc(60*var(--svh)))] pt-12 pb-32 md:pt-28"
          : "min-h-[max(32rem,calc(88*var(--svh)))] pt-16 pb-40 md:pt-32"
      }`}
    >
      <Halftone />
      <div data-fade-pointer className="relative">
        <div className="relative mx-auto w-fit">
          <h1
            ref={titleRef}
            id="page-heading"
            // Longer titles are smaller, so they fit on one line on phones.
            style={{ fontSize: `min(${155 / title.length}vw, calc(24 * var(--svh)), 10rem)` }}
            className="leading-[1.2] whitespace-nowrap text-white [-webkit-text-stroke:0.12em_#8a070a] [paint-order:stroke_fill]"
          >
            {title}
          </h1>
          <span
            ref={pixelsRef}
            aria-hidden="true"
            className="absolute inset-0 bg-brand"
            style={{ clipPath: HIDDEN }}
          />
        </div>
        <Reveal delay={0.4}>
          <p className="mx-auto mt-3 max-w-2xl font-mono text-xl text-balance text-white [-webkit-text-stroke:5px_#8a070a] [paint-order:stroke_fill] md:text-2xl">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** Builds the title out of pixels, once the intro is over. */
function usePixelEntrance() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pixelsRef = useRef<HTMLSpanElement>(null);
  const isContentVisible = useContentVisible();

  // Before the first paint, so the finished title doesn't flash.
  useLayoutEffect(() => {
    const title = titleRef.current;
    const pixels = pixelsRef.current;
    if (!title || !pixels || prefersReducedMotion()) return;

    const draw = (progress: number) => {
      const paths = pixelPaths(
        title.offsetWidth,
        title.offsetHeight,
        progress,
        1,
        TITLE_PIXEL_SIZE,
      );
      title.style.clipPath = progress === 1 ? "none" : paths.after;
      pixels.style.clipPath = paths.pixels;
    };

    draw(0);
    if (!isContentVisible) return;
    const animation = animate(0, 1, {
      duration: TITLE_SECONDS,
      ease: "linear",
      onUpdate: draw,
    });
    return () => animation.stop();
  }, [isContentVisible]);

  return { titleRef, pixelsRef };
}
