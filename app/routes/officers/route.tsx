import { PageHeader } from "~/components/layout/page-header";
import { Section } from "~/components/layout/section";
import { officers } from "~/data/content";
import { officerGroups } from "~/data/officers";

import { OfficerList } from "./_component/officer-list";

export function meta() {
  return [
    { title: officers.meta.title },
    { name: "description", content: officers.meta.description },
  ];
}

export default function Officers() {
  return (
    <>
      <PageHeader
        title={officers.title}
        description={officers.description}
      />
      {officerGroups.map(({ title, rows }) => (
        <Section key={title} title={title}>
          <OfficerList officers={rows.flat()} />
        </Section>
      ))}
    </>
  );
}
