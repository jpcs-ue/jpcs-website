import { LinkCard } from "~/components/pixel/link-card";
import { createDrawing } from "~/components/pixel/pixel-drawing";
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
          <LinkCard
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
          </LinkCard>
        </Reveal>
        <Reveal delay={0.15}>
          <LinkCard
            title={details.emailLabel}
            drawing={envelope}
            color="bg-brand text-on-brand"
            lightColors={["#c4262c", "#cc302b", "#d63a2b"]}
            href={`mailto:${site.email}`}
            action={details.emailAction}
          >
            <span className="wrap-anywhere">{site.email}</span>
          </LinkCard>
        </Reveal>
      </address>
      <Reveal className="mx-auto mt-8 max-w-6xl lg:mt-12">
        <EmbedCard fallback={details.mapFallback}>
          <iframe
            src={site.mapEmbedUrl}
            title={details.mapLabel}
            loading="lazy"
            allowFullScreen
            className="block h-[clamp(20rem,calc(60*var(--svh)),32rem)] w-full"
          />
        </EmbedCard>
      </Reveal>
    </section>
  );
}
