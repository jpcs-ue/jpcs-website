import { useScroll } from "motion/react";
import { type ReactNode, useRef } from "react";
import { Link } from "react-router";

import { Bracket } from "./bracket";
import { PixelCard } from "./pixel-card";
import { type Drawing, PixelDrawing } from "./pixel-drawing";

type LinkCardProps = {
  title: string;
  drawing: Drawing;
  color: string;
  lightColors: string[];
  /** A page on this site. Use either this or `href`. */
  to?: string;
  /** Anything outside of this site. */
  href?: string;
  /** What the link does. */
  action: string;
  children: ReactNode;
};

/** Covers the whole card, so all of it can be tapped. */
const linkStyles =
  "mt-auto flex min-h-12 items-center font-mono text-xl outline-none after:absolute after:inset-0 after:-outline-offset-8 after:outline-current focus-visible:after:outline-2 md:text-2xl";

/** A card with a drawing that is one big link. */
export function LinkCard({
  title,
  drawing,
  color,
  lightColors,
  to,
  href,
  action,
  children,
}: LinkCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.5"],
  });

  const label = (
    <span className="relative flex items-center gap-3">
      {action}
      <Bracket
        isClosing
        className="h-4 transition-[translate] duration-200 ease-[steps(4)] group-hover:translate-x-2 motion-reduce:transition-none"
      />
    </span>
  );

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
        {to ? (
          <Link to={to} className={linkStyles}>
            {label}
          </Link>
        ) : (
          <a href={href} className={linkStyles}>
            {label}
          </a>
        )}
      </PixelCard>
    </div>
  );
}
