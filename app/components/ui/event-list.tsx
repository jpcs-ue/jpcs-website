import type { Event } from "~/data/content";

import { Reveal } from "./reveal";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  // Event dates have no time, so they parse as UTC midnight.
  timeZone: "UTC",
});

type EventListProps = {
  events: Event[];
  emptyMessage: string;
};

export function EventList({ events, emptyMessage }: EventListProps) {
  if (events.length === 0) {
    return <p className="text-muted">{emptyMessage}</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {events.map((event, index) => (
        <li key={`${event.date}-${event.title}`}>
          <Reveal delay={Math.min(index, 3) * 0.1}>
            <article className="grid gap-2 py-6 md:grid-cols-[12rem_1fr] md:gap-8">
              <time dateTime={event.date} className="font-mono text-lg text-accent">
                {dateFormat.format(new Date(event.date))}
              </time>
              <div>
                <h3 className="text-lg font-semibold">{event.title}</h3>
                <p className="mt-1 text-muted">{event.location}</p>
                <p className="mt-2 max-w-prose">{event.description}</p>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
