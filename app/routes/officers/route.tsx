import { PageHeader } from "~/components/layout/page-header";
import { Section } from "~/components/layout/section";
import { officers } from "~/data/content";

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
      <Section title={officers.boardTitle}>
        <OfficerList />
      </Section>
    </>
  );
}
