import { useScroll } from "motion/react";
import { useRef } from "react";

import { drawings } from "~/components/pixel/drawings";
import { PixelCard } from "~/components/pixel/pixel-card";
import { PixelDrawing } from "~/components/pixel/pixel-drawing";
import { Reveal } from "~/components/ui/reveal";
import { type Tool, tools } from "~/data/content";

import "./css/upcoming-tools.css";

const { upcoming } = tools;

/** Tools that are still being built, behind barrier tape. */
export function UpcomingTools() {
  return (
    // The padding leaves room for the wave of the section above.
    <section
      aria-labelledby="upcoming-heading"
      className="mx-auto w-full max-w-6xl px-4 pt-[clamp(13rem,calc(46*var(--svh)),26rem)] pb-24 sm:px-6 lg:px-8"
    >
      <Reveal>
        <h2
          id="upcoming-heading"
          className="text-center text-[clamp(2.25rem,7vw,5.5rem)] leading-[1.05] text-balance text-brand"
        >
          {upcoming.title}
        </h2>
      </Reveal>
      <ul className="mt-12 grid gap-8 md:mt-16 md:grid-cols-2 lg:gap-12">
        {upcoming.items.map((tool, index) => (
          <li key={tool.title}>
            <Reveal delay={index * 0.12} className="h-full">
              <UpcomingTool {...tool} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function UpcomingTool({ drawing, title, description }: Tool) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.5"],
  });

  return (
    <div ref={ref} className="h-full">
      <PixelCard
        className="bg-[#f4f4f5] pb-10 text-[#18181b]"
        lightColors={["#ececee", "#fdebcf", "#fdd9a5"]}
      >
        <p className="upcoming-tape relative flex h-16 items-center justify-center">
          <span className="bg-[#18181b] px-4 py-1 font-mono text-xl text-[#ffe14d] uppercase">
            {upcoming.status}
          </span>
        </p>
        <div className="relative px-7 pt-8 md:px-8 lg:px-12">
          <PixelDrawing
            drawing={drawings[drawing]}
            progress={scrollYProgress}
            className="h-24 md:h-30"
          />
          <h3 className="mt-8 text-3xl leading-none lg:text-4xl">{title}</h3>
          <p className="mt-4 text-lg leading-relaxed">{description}</p>
        </div>
      </PixelCard>
    </div>
  );
}
