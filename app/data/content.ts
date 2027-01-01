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

export type Stat = {
  value: number;
  suffix: string;
  label: string;
  /** The pixel drawing beside the number. */
  drawing: "members" | "calendar";
};

export type Value = {
  /** The pixel drawing on the card. */
  drawing: "calculator" | "target" | "cap";
  title: string;
  description: string;
};

export const site = {
  // TODO: add the address without a trailing slash, like "https://example.com".
  // Link previews on social media need it to show public/og-image.png.
  url: "",
  name: "JPCS",
  fullName: "Junior Philippine Computer Society",
  campus: "UE - Manila",
  campusFull: "University of the East - Manila",
  description:
    "Empowering the next generation of tech leaders through innovation, collaboration, and excellence.",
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

export const footer = {
  // Shown above the links on every page except the contact page.
  community: {
    title: "Ready to shape the future?",
    description:
      "Join the Junior Philippine Computer Society - UE Manila Chapter and be part of the most dynamic tech community on campus.",
    link: { to: "/contact", label: "Join the community" },
  },
  linksTitle: "Explore",
};

export const home = {
  meta: {
    title: `${site.name} | ${site.fullName}`,
    description: site.description,
  },
  hero: {
    shortTitle: site.name,
    title: site.fullName,
    campus: site.campus,
    // The home page shows the start, then one word at a time. Screen readers
    // and visitors who turn off animations get the full sentence instead.
    description: site.description,
    descriptionStart: "Empowering the next generation of tech leaders through",
    descriptionWords: ["innovation", "collaboration", "excellence"],
    primaryLink: { to: "/events", label: "Discover more" },
    secondaryLink: { to: "/contact", label: "Get in touch" },
  },
  chapter: {
    eyebrow: "About the chapter",
    // Each line slides in from its own side.
    titleLines: ["A community of", "innovators"],
    description:
      "The Junior Philippine Computer Society UE Manila Chapter (JPCS-UE) is the premier student-led technology organization in the University of the East. We are dedicated to nurturing the potential of every ICT student, providing them with the resources, mentorship, and community needed to excel in the digital age.",
    stats: [
      { value: 50, suffix: "+", label: "Active members", drawing: "members" },
      { value: 10, suffix: "+", label: "Annual events", drawing: "calendar" },
    ] satisfies Stat[],
  },
  gallery: {
    eyebrow: "Gallery",
    title: "Moments from the chapter",
    // The images are in gallery.ts.
  },
  campaigns: {
    title: "Our events & campaigns",
    description:
      "Take a look at what we've been up to. From general assemblies to webinars, JPCS-UE is always active.",
    // The images are in event-images.ts.
    // Shown below the folder once it has closed.
    folder: {
      label: "Filed under: good times",
      description: "There's always room for one more.",
    },
  },
  values: {
    titleLines: ["Core", "excellence"],
    // One card each, which revolve around the title.
    items: [
      {
        drawing: "calculator",
        title: "Innovation",
        description:
          "Pushing boundaries in software development and emerging tech.",
      },
      {
        drawing: "target",
        title: "Leadership",
        description:
          "Developing the next generation of industry-ready tech leaders.",
      },
      {
        drawing: "cap",
        title: "Civic duty",
        description:
          "Using technology to solve real-world problems for the community.",
      },
    ] satisfies Value[],
  },
  team: {
    title: "Meet the team",
    description: "The students who keep the chapter running.",
    // The people are in team.ts. These are the labels on their cards.
    labels: {
      role: "Role",
      yearLevel: "Year level",
      hobbies: "Hobbies",
      futureCareer: "Future career",
      motto: "Motto",
    },
    link: { to: "/officers", label: "View all officers" },
  },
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
