import type { ReactNode } from "react";

import { Reveal } from "~/components/ui/reveal";

type StatusPageProps = {
  status?: number;
  title: string;
  description: string;
  /** Links or buttons that help the visitor move on. */
  actions: ReactNode;
  children?: ReactNode;
};

/** Shared layout for the 404 and error pages. */
export function StatusPage({
  status,
  title,
  description,
  actions,
  children,
}: StatusPageProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-28 lg:px-8">
      <Reveal fade={false}>
        {status && <p className="font-mono text-2xl text-accent">{status}</p>}
        <h1 className="mt-2 text-3xl font-bold text-balance md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl font-mono text-xl text-muted">{description}</p>
        <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
      </Reveal>
      {children}
    </section>
  );
}
