export type TeamMember = {
  name: string;
  role: string;
  yearLevel: string;
  hobbies: string[];
  futureCareer: string;
  motto: string;
  photo: {
    /** Path inside the public folder. Use a headshot without a background. */
    src: string;
    /** What the photo shows, for people who can't see it. */
    alt: string;
  };
};

/**
 * The three people on the home page. Put their photos in public/team, as PNG
 * or WebP with a transparent background, cut off at the bottom edge.
 * TODO: replace the placeholders with real people.
 */
export const teamMembers: TeamMember[] = [
  {
    name: "First Officer",
    role: "President",
    yearLevel: "To be added",
    hobbies: ["Hobby one", "Hobby two", "Hobby three"],
    futureCareer: "Dream job goes here",
    motto: "A motto to live by goes here.",
    photo: { src: "/team/member-1.png", alt: "Placeholder for a headshot" },
  },
  {
    name: "Second Officer",
    role: "Vice President",
    yearLevel: "To be added",
    hobbies: ["Hobby one", "Hobby two", "Hobby three"],
    futureCareer: "Dream job goes here",
    motto: "A motto to live by goes here.",
    photo: { src: "/team/member-2.png", alt: "Placeholder for a headshot" },
  },
  {
    name: "Third Officer",
    role: "Secretary",
    yearLevel: "To be added",
    hobbies: ["Hobby one", "Hobby two", "Hobby three"],
    futureCareer: "Dream job goes here",
    motto: "A motto to live by goes here.",
    photo: { src: "/team/member-3.png", alt: "Placeholder for a headshot" },
  },
];
