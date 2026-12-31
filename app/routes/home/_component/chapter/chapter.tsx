import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { LitText } from "~/components/ui/lit-text";
import { Reveal } from "~/components/ui/reveal";
import { home } from "~/data/content";

import "../css/chapter.css";
import { BulbLight } from "./bulb-light";
import { LightBulb } from "./light-bulb";
import { Stat } from "./stat";

const { chapter } = home;

/** Introduces the chapter in three steps that follow the scroll position. */
export function Chapter() {
  return (
    // The background is a separate layer so the pointer pixels show above it.
    <section
      data-red-section
      aria-labelledby="chapter-heading"
      className="relative text-on-brand before:absolute before:inset-0 before:-z-20 before:bg-brand"
    >
      <Heading />
      {/* Positioned, so the text stays above the light of the bulb. */}
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6 md:pb-40 lg:px-8">
        <LitText className="text-2xl leading-snug font-medium text-pretty sm:text-3xl md:text-4xl lg:text-5xl lg:leading-tight">
          {chapter.description}
        </LitText>
        <ul className="mt-16 grid gap-4 sm:grid-cols-2 sm:gap-6 md:mt-28">
          {chapter.stats.map((stat, index) => (
            <li key={stat.label}>
              <Reveal delay={index * 0.15}>
                <Stat {...stat} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Two lines slide in from opposite sides and meet. Then a bulb is drawn and shines. */
function Heading() {
  const ref = useRef<HTMLDivElement>(null);
  // 0 when the area enters the screen, 1 when the heading is let go.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const fromRight = useTransform(scrollYProgress, [0.12, 0.5], ["70vw", "0vw"]);
  const fromLeft = useTransform(scrollYProgress, [0.12, 0.5], ["-70vw", "0vw"]);
  const bulbProgress = useTransform(scrollYProgress, [0.5, 0.74], [0, 1]);
  const lightProgress = useTransform(scrollYProgress, [0.76, 0.93], [0, 1]);

  return (
    <div ref={ref} className="chapter-intro">
      <div data-pixel-hover className="chapter-pinned">
        <BulbLight progress={lightProgress} />
        <header className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-lg tracking-[0.2em] text-[#ffe14d] uppercase md:text-2xl">
            {chapter.eyebrow}
          </p>
          <div className="chapter-heading mt-3 md:mt-5">
            <h2 id="chapter-heading">
              {chapter.titleLines.map((line, index) => (
                <motion.span
                  key={line}
                  style={{ x: index % 2 ? fromLeft : fromRight }}
                  className="chapter-line block w-fit"
                >
                  {/* The space separates the lines for screen readers. */}
                  {line}{" "}
                </motion.span>
              ))}
            </h2>
            <LightBulb progress={bulbProgress} />
          </div>
        </header>
      </div>
    </div>
  );
}
