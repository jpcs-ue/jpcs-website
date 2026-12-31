import { ButtonLink } from "~/components/button-link";
import { home } from "~/data/content";

const { hero } = home;

export function Hero() {
  return (
    <section className="border-b border-line bg-raised">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-28 lg:px-8">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
          {hero.title}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted md:text-xl">
          {hero.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={hero.primaryLink.to}>
            {hero.primaryLink.label}
          </ButtonLink>
          <ButtonLink to={hero.secondaryLink.to} variant="secondary">
            {hero.secondaryLink.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
