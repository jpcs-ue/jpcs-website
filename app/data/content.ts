/**
 * All the text on the site. Edit this file to change what the pages say.
 * Items marked TODO are placeholders.
 */

export type Stat = {
  value: number;
  suffix: string;
  label: string;
  /** The pixel drawing beside the number. */
  drawing: "members" | "calendar";
};

export type Tool = {
  /** The pixel drawing on the card. */
  drawing: "calculator" | "target" | "cap" | "clock" | "schedule";
  title: string;
  description: string;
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
  // TODO: add the final address, like "https://www.example.com". Search engines
  // and link previews use the address of each visit until then, which can list
  // the site twice if it has more than one.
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
  tools: { to: "/tools", label: "Student tools" },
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
    title: `${site.name} UE Manila | ${site.fullName}`,
    description:
      "JPCS UE Manila is the student tech organization of the University of the East. Join our hackathons, tech talks, webinars and competitions for ICT students.",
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
    primaryLink: { to: "/about", label: "Discover more" },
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
    // The people are in officers.ts, and their photos in team.ts. These are the labels on their cards.
    labels: {
      role: "Role",
      yearLevel: "Year level",
      hobbies: "Hobbies",
      futureCareer: "Future career",
      motto: "Motto",
    },
    link: { to: "/about#officers", label: "View all officers" },
  },
};

export const about = {
  meta: {
    title: `About us and our officers | ${site.name} UE Manila`,
    description:
      "Read the story, vision and mission of the Junior Philippine Computer Society at UE Manila, and meet the officers and adviser behind the chapter.",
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

export const tools = {
  meta: {
    title: `Free GWA and grade calculators for UE students | ${site.name}`,
    description:
      "Free tools for University of the East students: compute your GWA, check your Latin honors, and find the grades you need to reach your target.",
  },
  title: "Student tools",
  description:
    "Empowering computer science students with essential utilities for academic success.",
  academic: {
    title: "Academic performance",
    action: "Open tool",
    items: [
      {
        drawing: "cap",
        title: "Academic hub",
        description:
          "Unified tracker for GWA, Latin Honors, and Scholarship eligibility with Excel import.",
        to: "/tools/gwa",
      },
      {
        drawing: "target",
        title: "Target GWA calculator",
        description:
          "Calculate what grades you need in remaining units to reach your goal GWA.",
        to: "/tools/target",
      },
      {
        drawing: "calculator",
        title: "Grade calculator",
        description:
          "Determine the required final exam score to pass or hit a target subject grade.",
        to: "/tools/final",
      },
    ] satisfies (Tool & { to: string })[],
  },
  upcoming: {
    title: "Productivity & scheduling",
    status: "Coming soon",
    items: [
      {
        drawing: "clock",
        title: "Productivity hub",
        description:
          "Unified command center for Study Planning, Pomodoro Timer, and Assignment Tracking.",
      },
      {
        drawing: "schedule",
        title: "Class scheduler",
        description:
          "Premium visual timeblocking for your weekly classes with easy URL sharing.",
      },
    ] satisfies Tool[],
  },
};

/** Text that all the tool pages share. */
export const toolPage = {
  guideTitle: "How it works",
  back: { to: "/tools", label: "All student tools" },
  disclaimer: {
    title: "Unofficial estimate",
    text: "Use these results for planning only. Your final grades, honors and scholarships depend on official university records, the UE Student Manual and your professors.",
  },
  privacy: {
    title: "Your data stays with you",
    text: "What you enter is saved in this browser only. It isn't sent to JPCS or the university, and clearing your browser data deletes it.",
  },
};

export type Guide = { title: string; lines: string[] };

export const targetTool = {
  meta: {
    title: `Target GWA calculator for UE students | ${site.name} UE Manila`,
    description:
      "Enter your current GWA and units to find the average grade you need in your remaining units to reach your goal. Free, with no account needed.",
  },
  title: "Target GWA",
  description: "Find the average grade you need to reach your goal.",
  formTitle: "Your units",
  fields: {
    currentGwa: { label: "Current GWA", hint: "For example 1.75" },
    completedUnits: { label: "Completed units", hint: "For example 60" },
    targetGwa: { label: "Target GWA", hint: "For example 1.50" },
    remainingUnits: { label: "Remaining units", hint: "For example 40" },
  },
  errors: {
    grade: "Enter a grade from 1.00 to 5.00",
    completedUnits: "Units can't be negative",
    remainingUnits: "Enter more than 0 units",
  },
  reset: "Reset",
  resultTitle: "Average grade you need",
  results: {
    empty: "Fill in all four fields to see your result.",
    impossible:
      "This target is out of reach. Even straight 1.00 grades wouldn't get you there.",
    possible: "Keep this average in your remaining units to reach your target.",
    easy: "Any passing average gets you there. Just keep every grade at 3.00 or better.",
  },
  guide: [
    {
      title: "Where to find your numbers",
      lines: [
        "Your completed units and current GWA are in the student portal, under Grades or Curriculum.",
      ],
    },
    {
      title: "The formula",
      lines: [
        "(Target GWA × all units − current GWA × completed units) ÷ remaining units",
      ],
    },
  ] satisfies Guide[],
};

export const gwaTool = {
  meta: {
    title: `GWA calculator and Latin honors tracker | ${site.name} UE Manila`,
    description:
      "Compute your UE GWA and see if you qualify for Latin honors or a scholarship. Import your grades from the student portal or type them in. Free.",
  },
  title: "Academic hub",
  description: "Track your GWA, Latin honors and scholarships.",
  recordsTitle: "Your records",
  import: "Import Excel file",
  importing: "Importing…",
  addYear: "Add year",
  addSemester: "Add semester",
  addSubject: "Add subject",
  clear: "Clear all",
  empty:
    "Import the grades file from your student portal, or add a year to start.",
  messages: {
    imported: "Your records are imported.",
    noRecords: "There are no grades in this file.",
    unreadable:
      "This file can't be read. Use the .xlsx or .xls file from the student portal, up to 10 MB.",
    clear: "Delete all your records?",
    removeYear: "Delete this year and all its subjects?",
    removeSemester: "Delete this semester and all its subjects?",
  },
  fields: {
    year: "School year",
    semester: "Semester",
    code: "Code",
    description: "Subject",
    type: "Type",
    grade: "Grade",
    units: "Units",
    planned: "Planned",
    noGrade: "None",
  },
  // Short, so they fit in the column.
  types: {
    "General Education": "GE",
    Professional: "Professional",
    "Physical Education": "PE",
    NSTP: "NSTP",
  },
  remove: "Remove",
  newSemesters: ["First semester", "Second semester", "Summer"],
  newSemester: "New semester",
  summary: {
    title: "GWA",
    units: "units counted",
    honorsTitle: "Latin honors",
    empty: "No grades yet",
    honors: {
      summa: "Summa Cum Laude",
      magna: "Magna Cum Laude",
      cumLaude: "Cum Laude",
      none: "None",
    },
    countTitle: "Count in the GWA",
    countPlanned: "Planned grades",
    countPe: "PE",
    countNstp: "NSTP",
  },
  semester: {
    gwa: "GWA",
    scholarship: {
      university: "University scholarship next semester",
      college: "College scholarship next semester",
      none: "No scholarship next semester",
    },
  },
  guide: [
    {
      title: "Latin honors",
      lines: [
        "Summa Cum Laude: 1.0000 to 1.2000",
        "Magna Cum Laude: 1.2001 to 1.4000",
        "Cum Laude: 1.4001 to 1.6000",
        "PE counts and NSTP doesn't. Any 5.00, D, W or LFR means no honors.",
      ],
    },
    {
      title: "Scholarships",
      lines: [
        "Your grades in one semester decide the next one. PE and NSTP don't count.",
        "University scholarship: semester GWA of 1.25 or better",
        "College scholarship: semester GWA of 1.50 or better",
        "Both need an overall GWA of 1.60 or better, and no failing marks.",
      ],
    },
    {
      title: "Marks",
      lines: [
        "1.00 is the highest grade, 3.00 the lowest passing one, and 5.00 is a failure.",
        "D is dropped, W is withdrawn and LFR is lapsed. They have no value in the GWA.",
      ],
    },
    {
      title: "Planned grades",
      lines: [
        "Mark a subject as planned to try out a grade. You can leave planned grades out of the result at any time.",
      ],
    },
  ] satisfies Guide[],
};

export const gradeTool = {
  meta: {
    title: `UE grade calculator: prelim, midterm and final | ${site.name}`,
    description:
      "Compute your prelim, midterm and final grades with UE's grading system, and see the scores you still need to pass or reach your target grade.",
  },
  title: "Grade calculator",
  description: "See your grade, and the scores you need to reach your target.",
  terms: { prelim: "Prelim", midterm: "Midterm", final: "Final" },
  settings: {
    title: "Grading settings",
    description:
      "Match these with your syllabus. Weights that don't add up to 100% are scaled.",
    name: "Name",
    weight: "Weight %",
    calcMode: "Scores",
    calcModes: {
      "Average Percentage": "Average",
      "Total Score": "Total points",
    },
    terms: "Used in",
    add: "Add category",
    newCategory: "New category",
    total: "Total weight",
    remove: "Remove",
    removeCategory: "Delete this category and all its scores?",
  },
  categories: {
    activities: "Activities",
    quizzes: "Quizzes",
    labs: "Labs",
    exam: "Exam",
    attendance: "Attendance and recitation",
  },
  score: "Score",
  total: "Out of",
  scoreTooHigh: "Higher than the total",
  planned: "Planned",
  remove: "Remove score",
  addScore: "Add score",
  noCategories: "No categories for this term. Add one in the settings.",
  clear: "Clear scores",
  clearQuestion: "Delete all your scores? Your settings stay.",
  target: {
    label: "Target grade",
    /** Followed by the score and the categories. */
    need: "You need",
    each: "or better in",
    any: "You reach this target with any score in",
    impossible: "This target is out of reach, even with 100% in",
    previous: "Add scores to the term before this one to see what you need.",
    done: "Every category has a score.",
    fill: "Plan these scores",
  },
  summary: {
    title: "Final grade",
    empty: "Add scores in all three terms to see your final grade.",
    termAlone: "This term alone",
    countPlanned: "Count planned scores",
  },
  guide: [
    {
      title: "How UE computes grades",
      lines: [
        "Each category counts as half of its raw score plus 50.",
        "Midterm = (prelim + 2 × this term alone) ÷ 3",
        "Final = (midterm + 2 × this term alone) ÷ 3",
      ],
    },
    {
      title: "Grades so far",
      lines: [
        "Categories without scores don't count yet, so your grade covers only what you have entered.",
      ],
    },
    {
      title: "Reaching a target",
      lines: [
        "Pick a target grade in a term to see the score you need in each category that has no scores yet.",
        "Plan these scores fills them in for you. Planned scores can be left out of the result.",
      ],
    },
  ] satisfies Guide[],
};

export const contact = {
  meta: {
    title: `Contact us | ${site.name} UE Manila`,
    description:
      "Reach JPCS UE Manila by email, on Facebook, Instagram or LinkedIn, or visit us at the University of the East, C.M. Recto Ave, Sampaloc, Manila.",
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
  secondaryLink: { to: "/about", label: "About us" },
};

export const error = {
  metaTitle: `Something went wrong | ${site.name}`,
  title: "Something went wrong",
  description:
    "We couldn't load this page. Try again, or come back in a few minutes.",
  retryLabel: "Try again",
  homeLink: { to: "/", label: "Go to home page" },
};
