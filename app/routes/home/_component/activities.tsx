import { Section } from "~/components/section";
import { home } from "~/data/content";

const { activities } = home;

export function Activities() {
  return (
    <Section title={activities.title}>
      <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
        {activities.items.map(({ title, description }) => (
          <li key={title}>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-muted">{description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
