import { useEffect, useRef, useState } from "react";

import { PixelButton } from "~/components/pixel/pixel-button";
import { PixelPattern } from "~/components/pixel/pixel-pattern";
import { Reveal } from "~/components/ui/reveal";
import { contact } from "~/data/content";

import { EmbedCard } from "./embed-card";

const { updates } = contact;

/** Facebook shows its feed at most this wide. */
const MAX_FEED_WIDTH = 500;
const FEED_HEIGHT = 640;

/** The latest posts of the Facebook page. */
export function Updates() {
  return (
    // Reaches behind the wave of the footer. data-red-section gives the
    // pointer pixels a dark color here.
    <section
      data-red-section
      aria-labelledby="updates-heading"
      className="relative -mb-(--wave-height) px-4 pt-16 pb-[calc(var(--wave-height)+5rem)] text-center sm:px-6 md:pt-24 lg:px-8"
    >
      <PixelPattern variant="zigzag" />
      <header data-fade-pointer className="relative">
        <h2
          id="updates-heading"
          className="text-[min(10vw,6rem)] leading-[1.05] text-white uppercase [-webkit-text-stroke:0.12em_#8a070a] [paint-order:stroke_fill]"
        >
          {updates.title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg font-medium text-balance text-[#2a0b09] md:text-xl">
          {updates.description}
        </p>
      </header>
      <Reveal className="mx-auto mt-12 max-w-[calc(500px+3rem)] md:mt-16">
        <EmbedCard fallback={updates.fallback}>
          <Feed />
        </EmbedCard>
      </Reveal>
      <div className="mt-10">
        <PixelButton to={updates.pageUrl}>{updates.linkLabel}</PixelButton>
      </div>
    </section>
  );
}

/** Facebook draws the feed at a fixed width, so it has to know ours first. */
function Feed() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const resizeObserver = new ResizeObserver(() => {
      setWidth(Math.min(element.clientWidth, MAX_FEED_WIDTH));
    });
    resizeObserver.observe(element);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ height: FEED_HEIGHT }}>
      {width > 0 && (
        <iframe
          // A new frame for a new width keeps it out of the browser's history.
          key={width}
          src={feedUrl(width)}
          title={updates.feedLabel}
          loading="lazy"
          className="block size-full"
        />
      )}
    </div>
  );
}

function feedUrl(width: number) {
  const options = new URLSearchParams({
    href: updates.pageUrl,
    tabs: "timeline",
    width: String(width),
    height: String(FEED_HEIGHT),
    small_header: "true",
    show_facepile: "false",
  });
  return `https://www.facebook.com/plugins/page.php?${options}`;
}
