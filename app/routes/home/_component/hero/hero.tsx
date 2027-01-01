import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef } from "react";

import { DitherWave } from "~/components/pixel/dither-wave";
import { PixelButton } from "~/components/pixel/pixel-button";
import { useContentVisible } from "~/components/layout/splash";
import { home } from "~/data/content";

import { CircuitPixels } from "./circuit-pixels";
import { HeroDescription } from "./hero-description";
import { HeroTitle } from "./hero-title";

const { hero } = home;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function Hero() {
  const isContentVisible = useContentVisible();
  const sectionRef = useRef<HTMLElement>(null);
  // 0 at the top of the page, 1 when the hero has scrolled out of view.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 240]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    // Fills the screen together with the navigation bar.
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-var(--nav-bar))] items-center"
    >
      <CircuitPixels />
      <DitherWave />
      <motion.div
        style={{ y, opacity }}
        className="relative w-full motion-reduce:transform-none! motion-reduce:opacity-100!"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate={isContentVisible ? "visible" : "hidden"}
          className="flex w-full flex-col items-stretch px-4 py-[min(2.5rem,6svh)] text-center sm:px-6 lg:px-8"
        >
          <motion.hgroup data-animated variants={item}>
            <HeroTitle />
            <p
              data-fade-pointer
              className="hero-campus mx-auto w-fit font-title text-brand"
            >
              {hero.campus}
            </p>
          </motion.hgroup>
          <motion.p
            data-animated
            variants={item}
            data-keep-clear
            data-fade-pointer
            className="mx-auto mt-[min(1.25rem,3svh)] w-fit max-w-3xl text-balance font-mono text-xl text-muted md:text-2xl"
          >
            <HeroDescription />
          </motion.p>
          <motion.div
            data-animated
            variants={item}
            data-keep-clear
            data-fade-pointer
            className="mx-auto mt-[min(2rem,5svh)] flex w-fit flex-wrap justify-center gap-x-2 gap-y-3"
          >
            <PixelButton to={hero.primaryLink.to} hasArrow>
              {hero.primaryLink.label}
            </PixelButton>
            <PixelButton to={hero.secondaryLink.to} variant="secondary">
              {hero.secondaryLink.label}
            </PixelButton>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
