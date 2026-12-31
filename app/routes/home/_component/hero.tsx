import { motion, type Variants } from "motion/react";

import { ButtonLink } from "~/components/button-link";
import { useContentVisible } from "~/components/splash";
import { home } from "~/data/content";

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

  return (
    // Fills the screen together with the navigation bar.
    <section className="flex min-h-[calc(100svh-var(--nav-bar))] items-center border-b border-line bg-raised">
      <motion.div
        variants={container}
        initial="hidden"
        animate={isContentVisible ? "visible" : "hidden"}
        className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <motion.h1
          data-animated
          variants={item}
          className="max-w-3xl text-4xl font-bold text-balance md:text-6xl"
        >
          {hero.title}
        </motion.h1>
        <motion.p
          data-animated
          variants={item}
          className="mt-5 max-w-xl font-mono text-xl text-muted md:text-2xl"
        >
          {hero.description}
        </motion.p>
        <motion.div
          data-animated
          variants={item}
          className="mt-8 flex flex-wrap gap-3"
        >
          <ButtonLink to={hero.primaryLink.to}>
            {hero.primaryLink.label}
          </ButtonLink>
          <ButtonLink to={hero.secondaryLink.to} variant="secondary">
            {hero.secondaryLink.label}
          </ButtonLink>
        </motion.div>
      </motion.div>
    </section>
  );
}
