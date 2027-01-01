import { useScroll } from "motion/react";
import { useRef } from "react";

import { PixelCard } from "~/components/pixel/pixel-card";
import {
  createDrawing,
  type Drawing,
  PixelDrawing,
} from "~/components/pixel/pixel-drawing";
import { Reveal } from "~/components/ui/reveal";
import { about } from "~/data/content";

const eye = createDrawing(
  [
    ".....rrrrrrrr.....",
    "...rrwwwwwwwwrr...",
    "..rwwwwooooowwwr..",
    ".rwwwwookkkoowwwr.",
    "rwwwwwokwkkkowwwwr",
    "rwwwwwokkkkkowwwwr",
    ".rwwwwookkkoowwwr.",
    "..rwwwwooooowwwr..",
    "...rrwwwwwwwwrr...",
    ".....rrrrrrrr.....",
  ],
  { r: "#8a070a", w: "#ffffff", o: "#f05a28", k: "#18181b" },
);

const flag = createDrawing(
  [
    "ww................",
    "wwyyyy............",
    "wwyyyyyyy.....yyyy",
    "wwyyyyyyyyyyyyyyyy",
    "wwyyyyyyyyyyyyyyyy",
    "wwooyyyyyyyyyyyyyy",
    "wwoooooyyyyyyyyyyy",
    "wwooooooooyyyyyooo",
    "ww...ooooooooooooo",
    "ww......oooooooo..",
    "ww................",
    "ww................",
    "ww................",
    "ww................",
  ],
  { w: "#ffffff", y: "#ffe14d", o: "#faae40" },
);

/** What the chapter wants to be, and what it does for that. */
export function Goals() {
  return (
    // The padding leaves room for the waves of the sections around it.
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pt-[clamp(13rem,calc(46*var(--svh)),26rem)] pb-[calc(var(--wave-height)+4rem)] sm:px-6 md:grid-cols-2 md:gap-8 lg:gap-12 lg:px-8">
      <Reveal>
        <Goal
          {...about.vision}
          id="vision"
          drawing={eye}
          color="bg-[#faae40] text-[#18181b]"
          lightColors={["#fdc65f", "#ffd95a", "#ffe98a"]}
        />
      </Reveal>
      <Reveal delay={0.15} className="md:mt-24">
        <Goal
          {...about.mission}
          id="mission"
          drawing={flag}
          color="bg-brand text-on-brand"
          // Not too bright, so the white text stays readable.
          lightColors={["#c4262c", "#cc302b", "#d63a2b"]}
        />
      </Reveal>
    </div>
  );
}

type GoalProps = {
  id: string;
  title: string;
  paragraphs: string[];
  drawing: Drawing;
  color: string;
  /** Light that follows the pointer, from weak to strong. */
  lightColors: string[];
};

function Goal({
  id,
  title,
  paragraphs,
  drawing,
  color,
  lightColors,
}: GoalProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.4"],
  });

  return (
    <section ref={ref} aria-labelledby={`${id}-heading`}>
      <PixelCard className={`p-7 md:p-8 lg:p-12 ${color}`} lightColors={lightColors}>
        <PixelDrawing
          drawing={drawing}
          progress={scrollYProgress}
          className="relative h-24 md:h-30"
        />
        <h2
          id={`${id}-heading`}
          className="relative mt-8 text-4xl leading-none lg:text-5xl"
        >
          {title}
        </h2>
        <div className="relative mt-5 space-y-4 text-lg leading-relaxed">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </PixelCard>
    </section>
  );
}
