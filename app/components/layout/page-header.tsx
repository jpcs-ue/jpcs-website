import { Reveal } from "~/components/ui/reveal";

type PageHeaderProps = {
  title: string;
  description: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="mx-auto w-full max-w-6xl px-4 pt-10 pb-4 sm:px-6 md:pt-16 lg:px-8">
      <Reveal>
        <h1 className="text-3xl font-bold text-balance md:text-5xl">
          {title}
        </h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-4 max-w-2xl font-mono text-xl text-muted">{description}</p>
      </Reveal>
    </header>
  );
}
