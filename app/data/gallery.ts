export type GalleryImage = {
  /** Path inside the public folder. */
  src: string;
  /** What the image shows, for people who can't see it. */
  alt: string;
  /**
   * The part that stays in view when a frame cuts the image, like "50% 0%" for
   * the top. The middle if it isn't set.
   */
  position?: string;
};

/**
 * The images that the frames on the home page fade through. Add as many as
 * you like: put the file in public/moments, as WebP and up to about 1280
 * pixels wide, and append a line here. The first eight show at the start.
 */
export const galleryImages: GalleryImage[] = [
  {
    src: "/moments/general-assembly.webp",
    alt: "A big group of members in a classroom with Halloween decorations",
  },
  {
    src: "/moments/booth-selfie.webp",
    alt: "A crowded selfie at the JPCS booth",
  },
  {
    src: "/moments/outdoor-booth.webp",
    alt: "Five students posing behind a booth with a Rubik's cube",
  },
  {
    src: "/moments/rso-week-booth.webp",
    alt: "Students at a booth with balloons and stickers",
  },
  {
    src: "/moments/seminar-group.webp",
    alt: "Organizers and guests in a row in front of a whiteboard",
  },
  {
    src: "/moments/campus-booth-selfie.webp",
    alt: "A selfie with students around a JPCS booth",
  },
  {
    src: "/moments/halloween-costumes.webp",
    alt: "Two students in Halloween costumes",
    position: "50% 80%",
  },
  {
    src: "/moments/awarding.webp",
    alt: "Four students, one of them holding a certificate",
  },
  {
    src: "/moments/logo-signs.webp",
    alt: "Students with big signs of the JPCS logo",
  },
  {
    src: "/moments/photo-booth.webp",
    alt: "Three students in front of a colorful backdrop",
  },
  {
    src: "/moments/hall-selfie.webp",
    alt: "A selfie of five students in a busy hall",
  },
  {
    src: "/moments/speaker.webp",
    alt: "A student with a microphone in front of a board that says Git Together",
  },
  {
    src: "/moments/listening.webp",
    alt: "Students listening in a classroom, one with cat ears",
  },
  {
    src: "/moments/speedcube.webp",
    alt: "Students solving Rubik's cubes while others wait",
  },
  {
    src: "/moments/jpcs-sign.webp",
    alt: "A student with a painted JPCS sign",
  },
  {
    src: "/moments/booth-snack.webp",
    alt: "A student with a drink at the JPCS booth",
  },
  {
    src: "/moments/speedcube-group.webp",
    alt: "Four students sitting together with Rubik's cubes",
  },
  {
    src: "/moments/selfie-of-three.webp",
    alt: "A selfie of three students",
  },
  {
    src: "/moments/orange-booth.webp",
    alt: "Three students behind a booth with an orange tablecloth",
  },
  {
    src: "/moments/presenting.webp",
    alt: "Two students talking in front of an audience",
  },
  {
    src: "/moments/classroom-selfie.webp",
    alt: "A selfie in a classroom with green chairs",
  },
  {
    src: "/moments/laughing.webp",
    alt: "A student in uniform laughing",
    position: "50% 60%",
  },
  {
    src: "/moments/hall-pair.webp",
    alt: "A selfie of two students in a hall",
  },
  {
    src: "/moments/thumbs-up.webp",
    alt: "A student giving a thumbs up",
    position: "50% 0%",
  },
  {
    src: "/moments/working.webp",
    alt: "Students gathered around a laptop",
  },
  {
    src: "/moments/logo-signs-group.webp",
    alt: "A group of students laughing behind JPCS signs",
  },
  {
    src: "/moments/in-between.webp",
    alt: "A student looking up from a phone",
    position: "50% 5%",
  },
  {
    src: "/moments/waiting.webp",
    alt: "Two students standing by the wall",
  },
  {
    src: "/moments/behind-the-flowers.webp",
    alt: "Two students behind a flower arrangement",
  },
  {
    src: "/moments/parking-lot-dog.webp",
    alt: "An edited picture of a dog with a human face in a parking lot",
  },
];
