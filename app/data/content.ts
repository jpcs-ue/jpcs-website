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

export type Social = {
  /** The pixel drawing in social-lines.ts. */
  icon: "facebook" | "instagram" | "linkedin";
  name: string;
  handle: string;
  url: string;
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
  email: "jpcs.uemanila@gmail.com",
  address: ["University of the East", "2219 C.M. Recto Ave", "Sampaloc, Manila"],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=University+of+the+East+Manila+2219+C.M.+Recto+Ave",
  mapEmbedUrl:
    "https://www.google.com/maps?q=University+of+the+East+Manila+2219+C.M.+Recto+Ave&z=17&output=embed",
  socials: [
    {
      icon: "facebook",
      name: "Facebook",
      handle: "@jpcs.uemanila",
      url: "https://facebook.com/jpcs.uemanila",
    },
    {
      icon: "instagram",
      name: "Instagram",
      handle: "@jpcs.uemanila",
      url: "https://instagram.com/jpcs.uemanila",
    },
    {
      icon: "linkedin",
      name: "LinkedIn",
      handle: "jpcs-uemanila",
      url: "https://linkedin.com/company/jpcs-uemanila",
    },
  ] satisfies Social[],
};

export const navigation = {
  skipLink: "Skip to main content",
  label: "Main",
  openMenu: "Open menu",
  closeMenu: "Close menu",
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
  contactTitle: "Contact",
  socialsLabel: "Social channels",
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
  description:
    "Learn about our history, mission, and the team driving JPCS UE Manila forward.",
  story: {
    title: "Our chapter's story",
    // Drawn in pixels. Screen readers hear the label with the year.
    yearLabel: "Established",
    year: "2025",
    paragraphs: [
      "The Junior Philippine Computer Society - UE Manila Chapter was officially established in 2025 with a vision to revitalize ICT student engagement within the University of the East Manila.",
      "Recognizing the need for a dedicated platform for technology enthusiasts, a group of passionate student leaders came together to form this chapter. Our goal is to bridge the gap between classroom theory and real-world application, providing a space where students can innovate, collaborate, and grow as future IT professionals.",
    ],
  },
  vision: {
    title: "Our vision",
    paragraphs: [
      "Our vision is to build a vibrant community of aspiring technologists at UE Manila, fostering a culture of excellence, creativity, and ethical practice in computer science. By empowering our members to use technology for positive societal impact, we hope to be recognized as a driving force in shaping the future of innovation.",
    ],
  },
  mission: {
    title: "Our mission",
    paragraphs: [
      "The Junior Philippine Computer Society at UE Manila is dedicated to instilling a passion for computer science in young minds by providing an inclusive environment for learning, innovation, and professional development.",
      "Through engaging activities and educational initiatives, we hope to provide our members with the skills and knowledge they need to become competent technologists and responsible citizens.",
    ],
  },
  structure: {
    titleLines: ["Organizational", "structure"],
    description:
      "Meet the dedicated leaders and innovators driving the JPCS UE Manila Chapter for the 2025-2026 Academic Year.",
    // On the cards that show when hovering an officer.
    labels: {
      yearLevel: "Year level",
      hobbies: "Hobbies",
      future: "Future",
      motto: "Motto",
    },
    // The people are in officers.ts.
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
  // The people are in officers.ts.
};

export const contact = {
  meta: {
    title: `Contact | ${site.name}`,
    description: `Contact the ${site.fullName}.`,
  },
  title: "Contact us",
  description:
    "Connect with the Junior Philippine Computer Society UE Manila Chapter.",
  // The address, email and social channels are in `site`, at the top.
  details: {
    title: "Get in touch",
    addressLabel: "Address",
    addressAction: "Open in Google Maps",
    emailLabel: "Email",
    emailAction: "Send us an email",
    mapLabel: "Map of the University of the East Manila",
    // Behind the map, for when it can't load.
    mapFallback: "The map shows here. If it doesn't load, open the address above.",
  },
  channels: {
    title: "Social channels",
  },
  updates: {
    title: "Latest updates",
    description: "Stay in the loop with our activities on Facebook.",
    pageUrl: "https://www.facebook.com/jpcs.uemanila",
    feedLabel: "Latest Facebook posts",
    // Behind the feed, for when it can't load.
    fallback: "The posts from Facebook show here. If they don't load, open our page below.",
    linkLabel: "Visit our page",
  },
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
