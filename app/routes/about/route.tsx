import { ButtonLink } from "~/components/ui/button-link";
import { PageHeader } from "~/components/layout/page-header";
import { Reveal } from "~/components/ui/reveal";
import { Section } from "~/components/layout/section";
import { about } from "~/data/content";

export function meta() {
  return [
    { title: about.meta.title },
    { name: "description", content: about.meta.description },
  ];
}

export default function About() {
  return (
    <>
      <PageHeader title={about.title} description={about.description} />
      <Section title={about.mission.title}>
        <Reveal>
          <p className="max-w-prose">{about.mission.text}</p>
        </Reveal>
      </Section>
      <Section title={about.join.title}>
        <Reveal>
          <p className="mb-6 max-w-prose">{about.join.text}</p>
          <ButtonLink to={about.join.link.to}>{about.join.link.label}</ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
