import { EventList } from "~/components/ui/event-list";
import { PageHeader } from "~/components/layout/page-header";
import { Section } from "~/components/layout/section";
import { events } from "~/data/content";
import { getEvents } from "~/data/events";

import type { Route } from "./+types/route";

export function meta() {
  return [
    { title: events.meta.title },
    { name: "description", content: events.meta.description },
  ];
}

export function loader() {
  return getEvents();
}

export default function Events({ loaderData }: Route.ComponentProps) {
  const { upcoming, past } = loaderData;

  return (
    <>
      <PageHeader title={events.title} description={events.description} />
      <Section title={events.upcomingTitle}>
        <EventList
          events={upcoming}
          emptyMessage={events.upcomingEmpty}
        />
      </Section>
      {past.length > 0 && (
        <Section title={events.pastTitle}>
          <EventList events={past} emptyMessage={events.pastEmpty} />
        </Section>
      )}
    </>
  );
}
