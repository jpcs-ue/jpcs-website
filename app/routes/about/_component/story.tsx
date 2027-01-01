import { useScroll } from "motion/react";
import { useRef } from "react";

import { createDrawing, PixelDrawing } from "~/components/pixel/pixel-drawing";
import { PixelPattern } from "~/components/pixel/pixel-pattern";
import { LitText } from "~/components/ui/lit-text";
import { Reveal } from "~/components/ui/reveal";
import { about } from "~/data/content";

const { story } = about;

/** The digits 0 to 9 side by side, each 5 pixels wide with a gap of 1. */
const DIGITS = [
  "##### .##.. ##### ##### ##.## ##### ##### ##### ##### #####",
  "##.## ###.. ...## ...## ##.## ##... ##... ...## ##.## ##.##",
  "##.## .##.. ...## ...## ##.## ##... ##... ...## ##.## ##.##",
  "##.## .##.. ##### .#### ##### ##### ##### ..##. ##### #####",
  "##.## .##.. ##... ...## ...## ...## ##.## ..##. ##.## ...##",
  "##.## .##.. ##... ...## ...## ...## ##.## ..##. ##.## ...##",
  "##### ##### ##### ##### ...## ##### ##### ..##. ##### #####",
];

const yearDrawing = createDrawing(
  DIGITS.map((line, row) =>
    Array.from(story.year, (digit) => line.split(" ")[Number(digit)])
      .join(".")
      // The lower rows have a darker color.
      .replaceAll("#", row < 3 ? "y" : row < 5 ? "m" : "o"),
  ),
  { y: "#ffe14d", m: "#fdc65f", o: "#faae40" },
);

/** How the chapter started, next to its year in big pixels. */
export function Story() {
  const yearRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: yearRef,
    offset: ["start 0.95", "end 0.6"],
  });

  return (
    // data-red-section gives the pointer pixels a dark color here.
    <section
      data-red-section
      aria-labelledby="story-heading"
      className="relative text-white"
    >
      <PixelPattern variant="grid" />
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:py-32 lg:px-8">
        <Reveal>
          <h2
            id="story-heading"
            className="text-[clamp(2.5rem,8vw,6rem)] leading-[1.05] text-balance"
          >
            {story.title}
          </h2>
        </Reveal>
        <div className="mt-12 grid items-start gap-12 md:mt-20 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div ref={yearRef} data-pixel-hover className="lg:sticky lg:top-36">
            <p className="font-mono text-lg tracking-[0.2em] text-[#ffe14d] uppercase md:text-2xl">
              {story.yearLabel} <span className="sr-only">{story.year}</span>
            </p>
            <PixelDrawing
              drawing={yearDrawing}
              progress={scrollYProgress}
              className="mt-4 w-full max-w-lg"
            />
          </div>
          <div className="space-y-10">
            {story.paragraphs.map((paragraph) => (
              <LitText
                key={paragraph}
                className="text-2xl leading-snug font-medium text-pretty md:text-3xl"
              >
                {paragraph}
              </LitText>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
