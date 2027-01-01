import { drawings } from "~/components/pixel/drawings";
import { LinkCard } from "~/components/pixel/link-card";
import { PixelPattern } from "~/components/pixel/pixel-pattern";
import { Reveal } from "~/components/ui/reveal";
import { tools } from "~/data/content";

const { academic } = tools;

/** The tools that can be used now, each on a card that is one big link. */
export function AcademicTools() {
  return (
    // data-red-section gives the pointer pixels a dark color here.
    <section
      data-red-section
      aria-labelledby="academic-heading"
      className="relative px-4 py-20 text-white sm:px-6 md:py-28 lg:px-8"
    >
      <PixelPattern variant="keys" />
      <Reveal>
        <h2
          id="academic-heading"
          className="text-center text-[clamp(2.25rem,7vw,5.5rem)] leading-[1.05] text-balance"
        >
          {academic.title}
        </h2>
      </Reveal>
      <ul className="mx-auto mt-12 grid max-w-6xl gap-8 md:mt-16 lg:grid-cols-3">
        {academic.items.map(({ drawing, title, description, to }, index) => (
          <li key={to}>
            <Reveal delay={index * 0.12} className="h-full">
              <LinkCard
                title={title}
                drawing={drawings[drawing]}
                color="bg-white text-[#18181b]"
                lightColors={["#ffedd0", "#fdd08f", "#faae40"]}
                to={to}
                action={academic.action}
              >
                {description}
              </LinkCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
