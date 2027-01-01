import { useScroll } from "motion/react";
import { useRef } from "react";

import { PixelCard } from "~/components/pixel/pixel-card";
import { createDrawing, PixelDrawing } from "~/components/pixel/pixel-drawing";
import { socialLines } from "~/components/pixel/social-lines";
import { Reveal } from "~/components/ui/reveal";
import { contact, site, type Social } from "~/data/content";

const { channels } = contact;

const styles = {
  facebook: {
    drawing: createDrawing(socialLines.facebook, { "#": "#ffffff" }),
    color: "bg-brand text-on-brand",
    lightColors: ["#c4262c", "#cc302b", "#d63a2b"],
  },
  instagram: {
    drawing: createDrawing(socialLines.instagram, { "#": "#8a070a" }),
    color: "bg-[#faae40] text-[#18181b]",
    lightColors: ["#fdc65f", "#ffd95a", "#ffe98a"],
  },
  linkedin: {
    drawing: createDrawing(socialLines.linkedin, { "#": "#faae40" }),
    color: "bg-[#2a0b09] text-white",
    lightColors: ["#3f1411", "#5c100d", "#8a070a"],
  },
};

/** A big card for each social network. */
export function Channels() {
  return (
    // The padding leaves room for the waves of the sections around it.
    <section
      aria-labelledby="channels-heading"
      className="mx-auto w-full max-w-6xl px-4 pt-[clamp(13rem,calc(46*var(--svh)),26rem)] pb-[calc(var(--wave-height)+4rem)] sm:px-6 lg:px-8"
    >
      <Reveal>
        <h2
          id="channels-heading"
          className="text-center text-[clamp(2.25rem,8vw,6rem)] leading-[1.05] text-balance text-brand"
        >
          {channels.title}
        </h2>
      </Reveal>
      <ul className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6 md:mt-16 lg:gap-10">
        {site.socials.map((social, index) => (
          <li key={social.url}>
            <Reveal delay={index * 0.12} className="h-full">
              <Channel {...social} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Channel({ icon, name, handle, url }: Social) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.55"],
  });
  const { drawing, color, lightColors } = styles[icon];

  return (
    <div ref={ref} className="h-full">
      <PixelCard
        className={`flex flex-col items-center px-5 py-10 text-center lg:py-14 ${color}`}
        lightColors={lightColors}
      >
        <PixelDrawing
          drawing={drawing}
          progress={scrollYProgress}
          className="relative h-24 lg:h-36"
        />
        <h3 className="mt-8 text-2xl leading-none lg:text-4xl">
          {/* Covers the whole card, so all of it can be tapped. */}
          <a
            href={url}
            className="outline-none after:absolute after:inset-0 after:-outline-offset-8 after:outline-current focus-visible:after:outline-2"
          >
            <span className="relative">{name}</span>
          </a>
        </h3>
        <p className="relative mt-3 font-mono text-lg wrap-anywhere">
          {handle}
        </p>
      </PixelCard>
    </div>
  );
}
