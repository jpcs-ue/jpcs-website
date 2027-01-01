import { type Officer, officerGroups } from "./officers";

export type TeamMember = Officer & {
  photo: {
    /** Path inside the public folder. Use a headshot without a background. */
    src: string;
    /** What the photo shows, for people who can't see it. */
    alt: string;
  };
};

/**
 * The three people on the home page, by their role in officers.ts, which has
 * everything else about them. Put their photos in public/team, as PNG or WebP
 * with a transparent background, cut off at the bottom edge.
 */
const photos: Record<string, TeamMember["photo"]> = {
  President: {
    src: "/team/president.webp",
    alt: "Aldrin Noel Bandoy in a cap and glasses, resting their cheek on one hand",
  },
  "VP Internal": {
    src: "/team/vp-internal.webp",
    alt: "Louiegie Roldan smiling, in a white uniform with a UE lanyard",
  },
  "VP External": {
    src: "/team/vp-external.webp",
    alt: "Euwin Johnmiel Leongsun in a dark blue shirt, turned slightly to the side",
  },
};

export const teamMembers: TeamMember[] = officerGroups
  .flatMap(({ rows }) => rows.flat())
  .filter(({ role }) => role in photos)
  .map((officer) => ({ ...officer, photo: photos[officer.role] }));
