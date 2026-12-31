/**
 * All the text on the site. Edit this file to change what the pages say.
 * Items marked TODO are placeholders.
 */

export type Event = {
  title: string;
  /** Calendar date in Philippine time, as YYYY-MM-DD. */
  date: string;
  location: string;
  description: string;
};

export const site = {
  // TODO: add the address without a trailing slash, like "https://example.com".
  // Link previews on social media need it to show public/og-image.png.
  url: "",
  name: "JPCS",
  fullName: "Junior Philippine Computer Society",
  description:
    "A student organization for people who study, build and care about computing.",
  // TODO: replace with the chapter's real contact details.
  email: "hello@example.com",
  location: "Campus address to be added",
};

export const navigation = {
  skipLink: "Skip to main content",
  home: { to: "/", label: "Home" },
  about: { to: "/about", label: "About" },
  events: { to: "/events", label: "Events" },
  officers: { to: "/officers", label: "Officers" },
  contact: { to: "/contact", label: "Contact" },
};

export const home = {
  meta: {
    title: `${site.name} | ${site.fullName}`,
    description: site.description,
  },
  hero: {
    title: site.fullName,
    description: site.description,
    primaryLink: { to: "/events", label: "See events" },
    secondaryLink: { to: "/contact", label: "Contact us" },
  },
  activities: {
    title: "What we do",
    items: [
      {
        title: "Learn",
        description:
          "Workshops and talks on programming, design and technology.",
      },
      {
        title: "Build",
        description:
          "Projects you make with other students, from idea to release.",
      },
      {
        title: "Meet",
        description:
          "Events that connect you with classmates and people in tech.",
      },
    ],
  },
  upcomingEventsTitle: "Upcoming events",
};

export const about = {
  meta: {
    title: `About | ${site.name}`,
    description: `About the ${site.fullName}.`,
  },
  title: "About us",
  description: site.description,
  // TODO: replace with the chapter's own mission and history.
  mission: {
    title: "Our mission",
    text: "We help students grow in computing by learning together, sharing what we know and working on real projects.",
  },
  join: {
    title: "Join us",
    text: "You don't need experience to take part. Send us a message and we'll tell you how to join.",
    link: { to: "/contact", label: "Contact us" },
  },
};

export const events = {
  meta: {
    title: `Events | ${site.name}`,
    description: `Events by the ${site.fullName}.`,
  },
  title: "Events",
  description: "Workshops, contests and gatherings for students.",
  upcomingTitle: "Upcoming",
  upcomingEmpty: "No events are scheduled right now.",
  pastTitle: "Past",
  pastEmpty: "No past events yet.",
  // Any order works: pages sort these and move them to "Past" by date.
  // TODO: replace these samples with real events.
  items: [
    {
      title: "Sample: General assembly",
      date: "2027-01-22",
      location: "Venue to be added",
      description: "Meet the officers and hear the plans for the term.",
    },
    {
      title: "Sample: Web development workshop",
      date: "2027-02-12",
      location: "Venue to be added",
      description: "Build and publish a small website in one afternoon.",
    },
    {
      title: "Sample: Programming contest",
      date: "2027-03-05",
      location: "Venue to be added",
      description: "Solve problems in teams of three. Beginners are welcome.",
    },
  ] satisfies Event[],
};

export const officers = {
  meta: {
    title: `Officers | ${site.name}`,
    description: `Officers of the ${site.fullName}.`,
  },
  title: "Officers",
  description: "The students who run the organization.",
  boardTitle: "Executive board",
  // TODO: replace with the chapter's real officers.
  items: [
    { role: "President", name: "To be announced" },
    { role: "Vice President", name: "To be announced" },
    { role: "Secretary", name: "To be announced" },
    { role: "Treasurer", name: "To be announced" },
    { role: "Auditor", name: "To be announced" },
    { role: "Public Relations Officer", name: "To be announced" },
  ],
};

export const contact = {
  meta: {
    title: `Contact | ${site.name}`,
    description: `Contact the ${site.fullName}.`,
  },
  title: "Contact us",
  description: "Ask about membership, events or working with us.",
  detailsTitle: "Where to reach us",
  emailLabel: "Email",
  locationLabel: "Location",
};

export const notFound = {
  metaTitle: `Page not found | ${site.name}`,
  title: "Page not found",
  description:
    "This page doesn't exist or has moved. Check the address, or start again from the home page.",
  primaryLink: { to: "/", label: "Go to home page" },
  secondaryLink: { to: "/events", label: "See events" },
};

export const error = {
  metaTitle: `Something went wrong | ${site.name}`,
  title: "Something went wrong",
  description:
    "We couldn't load this page. Try again, or come back in a few minutes.",
  retryLabel: "Try again",
  homeLink: { to: "/", label: "Go to home page" },
};
