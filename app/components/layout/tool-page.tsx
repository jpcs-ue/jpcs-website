import type { ReactNode } from "react";

import { GridPattern } from "~/components/pixel/grid-pattern";
import { PixelButton } from "~/components/pixel/pixel-button";
import { PixelPattern } from "~/components/pixel/pixel-pattern";
import { WaveDivider } from "~/components/pixel/wave-divider";
import { Reveal } from "~/components/ui/reveal";
import { type Guide, toolPage } from "~/data/content";

import { PageOpening } from "./page-opening";

type ToolPageProps = {
  title: string;
  description: string;
  guide: Guide[];
  children: ReactNode;
};

/** A page with a tool on a dark background, and an explanation below it. */
export function ToolPage({ title, description, guide, children }: ToolPageProps) {
  return (
    <GridPattern>
      <PageOpening isShort title={title} description={description} />
      {/* data-red-section gives the pointer pixels a dark color here. */}
      <section
        data-red-section
        className="relative px-4 pt-8 pb-20 sm:px-6 md:pb-28 lg:px-8"
      >
        <PixelPattern variant="keys" />
        <div className="mx-auto max-w-7xl">{children}</div>
      </section>
      <WaveDivider shape="drip" color="maroon" />
      <ToolGuide guide={guide} />
    </GridPattern>
  );
}

function ToolGuide({ guide }: { guide: Guide[] }) {
  const { guideTitle, privacy, disclaimer, back } = toolPage;
  const items = [
    ...guide,
    ...[privacy, disclaimer].map(({ title, text }) => ({ title, lines: [text] })),
  ];

  return (
    // The padding leaves room for the wave of the section above.
    <section
      aria-labelledby="guide-heading"
      className="mx-auto w-full max-w-6xl px-4 pt-[clamp(13rem,calc(46*var(--svh)),26rem)] pb-24 sm:px-6 lg:px-8"
    >
      <Reveal>
        <h2
          id="guide-heading"
          className="text-center text-[clamp(2.25rem,7vw,5.5rem)] leading-[1.05] text-balance text-brand"
        >
          {guideTitle}
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-x-16 gap-y-12 md:mt-16 md:grid-cols-2">
        {items.map(({ title, lines }) => (
          <Reveal key={title}>
            <h3 className="text-2xl leading-tight md:text-3xl">{title}</h3>
            {lines.map((line) => (
              <p key={line} className="mt-3 text-lg leading-relaxed">
                {line}
              </p>
            ))}
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16 text-center">
        <PixelButton to={back.to}>{back.label}</PixelButton>
      </Reveal>
    </section>
  );
}
