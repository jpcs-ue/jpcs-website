import { ButtonLink } from "~/components/button-link";
import { PageHeader } from "~/components/page-header";
import { Section } from "~/components/section";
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
        <p className="max-w-prose">{about.mission.text}</p>
      </Section>
      <Section title={about.join.title}>
        <p className="mb-6 max-w-prose">{about.join.text}</p>
        <ButtonLink to={about.join.link.to}>{about.join.link.label}</ButtonLink>
      </Section>
    </>
  );
}
