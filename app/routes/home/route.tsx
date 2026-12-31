import { EventList } from "~/components/event-list";
import { Section } from "~/components/section";
import { events, home } from "~/data/content";
import { getEvents } from "~/data/events";

import type { Route } from "./+types/route";
import { Activities } from "./_component/activities";
import { Hero } from "./_component/hero";
import { SmoothScroll } from "./_component/smooth-scroll";

export function meta() {
  return [
    { title: home.meta.title },
    { name: "description", content: home.meta.description },
  ];
}

export function loader() {
  return { events: getEvents().upcoming.slice(0, 2) };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <SmoothScroll />
      <Hero />
      <Activities />
      <Section title={home.upcomingEventsTitle}>
        <EventList
          events={loaderData.events}
          emptyMessage={events.upcomingEmpty}
        />
      </Section>
    </>
  );
}
