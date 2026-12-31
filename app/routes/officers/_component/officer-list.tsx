import { Reveal } from "~/components/ui/reveal";
import type { Officer } from "~/data/officers";

export function OfficerList({ officers }: { officers: Officer[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {officers.map(({ role, name }, index) => (
        <Reveal
          key={role}
          delay={Math.min(index, 5) * 0.08}
          className="rounded-md border border-line p-5"
        >
          <dt className="font-mono text-lg text-muted">{role}</dt>
          <dd className="mt-1 text-lg font-semibold">{name}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
