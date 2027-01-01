import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { PixelPattern } from "~/components/pixel/pixel-pattern";
import { Reveal } from "~/components/ui/reveal";
import { about } from "~/data/content";
import { officerGroups } from "~/data/officers";

import { OfficerCard } from "./officer-card";
import "./css/structure.css";

const { structure } = about;

/** The officers from the adviser down, along a line that follows the scroll. */
export function Structure() {
  return (
    // Reaches behind the wave of the footer. data-red-section gives the
    // pointer pixels a dark color here.
    <section
      id="officers"
      data-red-section
      aria-labelledby="structure-heading"
      className="relative -mb-(--wave-height) overflow-x-clip px-4 pt-16 pb-[calc(var(--wave-height)+5rem)] sm:px-6 md:pt-24 lg:px-8"
    >
      <PixelPattern variant="stripes" />
      <header data-fade-pointer className="relative text-center">
        <h2
          id="structure-heading"
          className="text-[min(10vw,6rem)] leading-[1.05] text-white uppercase [-webkit-text-stroke:0.12em_#8a070a] [paint-order:stroke_fill]"
        >
          {structure.titleLines.map((line) => (
            <span key={line} className="block last:text-[#ffe14d]">
              {/* The space separates the lines for screen readers. */}
              {line}{" "}
            </span>
          ))}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg font-medium text-balance text-[#ffe9d6] md:text-xl">
          {structure.description}
        </p>
      </header>
      <Groups />
    </section>
  );
}

function Groups() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.8"],
  });
  const clipPath = useTransform(
    scrollYProgress,
    (progress) => `inset(0 0 ${(1 - progress) * 100}%)`,
  );

  return (
    <div
      ref={ref}
      className="relative mx-auto mt-10 max-w-7xl space-y-16 pt-16 md:mt-14 md:space-y-24"
    >
      <motion.div
        aria-hidden="true"
        style={{ clipPath }}
        className="structure-line pixel-shadow"
      />
      {officerGroups.map(({ title, rows }) => (
        <section key={title} aria-label={title} className="relative">
          <h3 className="pixel-corners mx-auto w-fit bg-[#faae40] px-8 py-4 text-center font-mono text-xl text-[#2a0b09] uppercase md:text-2xl">
            {title}
          </h3>
          {rows.map((officers) => (
            <ul
              key={officers[0].role}
              className="mt-8 flex flex-wrap justify-center gap-6 md:mt-10 md:gap-8"
            >
              {officers.map((officer, index) => (
                <li
                  key={officer.role}
                  className={`relative w-full max-w-sm has-aria-expanded:z-10 sm:w-[calc(50%-1rem)] ${
                    officers.length === 4
                      ? "xl:w-[calc(25%-1.5rem)]"
                      : "lg:w-[calc(33.333%-1.5rem)]"
                  }`}
                >
                  <Reveal delay={index * 0.1} className="h-full">
                    <OfficerCard officer={officer} />
                  </Reveal>
                </li>
              ))}
            </ul>
          ))}
        </section>
      ))}
    </div>
  );
}
