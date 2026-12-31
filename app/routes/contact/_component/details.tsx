import { useScroll } from "motion/react";
import { type ReactNode, useRef } from "react";

import { Bracket } from "~/components/pixel/bracket";
import { PixelCard } from "~/components/pixel/pixel-card";
import {
  createDrawing,
  type Drawing,
  PixelDrawing,
} from "~/components/pixel/pixel-drawing";
import { PixelPattern } from "~/components/pixel/pixel-pattern";
import { Reveal } from "~/components/ui/reveal";
import { contact, site } from "~/data/content";

import { EmbedCard } from "./embed-card";

const { details } = contact;

const pin = createDrawing(
  [
    "...rrrrrr...",
    "..rrrrrrrr..",
    ".rrrrrrrrrr.",
    "rrrrwwwwrrrr",
    "rrrwwwwwwrrr",
    "rrrwwwwwwrrr",
    "rrrwwwwwwrrr",
    "rrrrwwwwrrrr",
    ".rrrrrrrrrr.",
    ".dddddddddd.",
    "..dddddddd..",
    "...dddddd...",
    "....dddd....",
    ".....dd.....",
    ".....dd.....",
  ],
  { r: "#be1e2d", d: "#990a0d", w: "#ffffff" },
);

const envelope = createDrawing(
  [
    "yyyyyyyyyyyyyyyyyyyy",
    "yywwwwwwwwwwwwwwwwyy",
    "ywyywwwwwwwwwwwwyywy",
    "ywwwyywwwwwwwwyywwwy",
    "ywwwwwyywwwwyywwwwwy",
    "ywwwwwwwyyyywwwwwwwy",
    "ywwwwwwwwwwwwwwwwwwy",
    "ywwwwwwwwwwwwwwwwwwy",
    "ywwwwwwwwwwwwwwwwwwy",
    "ywwwwwwwwwwwwwwwwwwy",
    "ywwwwwwwwwwwwwwwwwwy",
    "yyyyyyyyyyyyyyyyyyyy",
  ],
  { y: "#faae40", w: "#ffffff" },
);

/** The address and email, each on a card that is one big link, and a map. */
export function Details() {
  return (
    // data-red-section gives the pointer pixels a dark color here.
    <section
      data-red-section
      aria-labelledby="details-heading"
      className="relative px-4 py-20 text-white sm:px-6 md:py-28 lg:px-8"
    >
      <PixelPattern variant="crosses" />
      <Reveal>
        <h2
          id="details-heading"
          className="text-center text-[clamp(2.5rem,8vw,6rem)] leading-[1.05]"
        >
          {details.title}
        </h2>
      </Reveal>
      <address className="mx-auto mt-12 grid max-w-6xl gap-8 not-italic md:mt-16 md:grid-cols-2 lg:gap-12">
        <Reveal>
          <Card
            title={details.addressLabel}
            drawing={pin}
            color="bg-[#faae40] text-[#18181b]"
            lightColors={["#fdc65f", "#ffd95a", "#ffe98a"]}
            href={site.mapUrl}
            action={details.addressAction}
          >
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Card>
        </Reveal>
        <Reveal delay={0.15}>
          <Card
            title={details.emailLabel}
            drawing={envelope}
            color="bg-brand text-on-brand"
            lightColors={["#c4262c", "#cc302b", "#d63a2b"]}
            href={`mailto:${site.email}`}
            action={details.emailAction}
          >
            <span className="wrap-anywhere">{site.email}</span>
          </Card>
        </Reveal>
      </address>
      <Reveal className="mx-auto mt-8 max-w-6xl lg:mt-12">
        <EmbedCard fallback={details.mapFallback}>
          <iframe
            src={site.mapEmbedUrl}
            title={details.mapLabel}
            loading="lazy"
            allowFullScreen
            className="block h-[clamp(20rem,60svh,32rem)] w-full"
          />
        </EmbedCard>
      </Reveal>
    </section>
  );
}

type CardProps = {
  title: string;
  drawing: Drawing;
  color: string;
  lightColors: string[];
  href: string;
  /** What the link does. */
  action: string;
  children: ReactNode;
};

function Card({
  title,
  drawing,
  color,
  lightColors,
  href,
  action,
  children,
}: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.5"],
  });

  return (
    <div ref={ref} className="group h-full">
      <PixelCard
        className={`flex flex-col items-start p-7 md:p-8 lg:p-12 ${color}`}
        lightColors={lightColors}
      >
        <PixelDrawing
          drawing={drawing}
          progress={scrollYProgress}
          className="relative h-24 md:h-30"
        />
        <h3 className="relative mt-8 text-3xl leading-none lg:text-4xl">
          {title}
        </h3>
        <p className="relative mt-4 mb-6 text-lg leading-relaxed md:text-xl">
          {children}
        </p>
        {/* Covers the whole card, so all of it can be tapped. */}
        <a
          href={href}
          className="mt-auto flex min-h-12 items-center font-mono text-xl outline-none after:absolute after:inset-0 after:-outline-offset-8 after:outline-current focus-visible:after:outline-2 md:text-2xl"
        >
          <span className="relative flex items-center gap-3">
            {action}
            <Bracket
              isClosing
              className="h-4 transition-[translate] duration-200 ease-[steps(4)] group-hover:translate-x-2 motion-reduce:transition-none"
            />
          </span>
        </a>
      </PixelCard>
    </div>
  );
}
