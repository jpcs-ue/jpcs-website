export type Officer = {
  role: string;
  name: string;
  // These show on hover on the about page.
  yearLevel: string;
  hobbies: string[];
  future: string;
  motto: string;
};

export type OfficerGroup = {
  title: string;
  /** From high to low. People in the same row stand side by side. */
  rows: Officer[][];
};

/** Everyone on the about and officers pages, for the 2025-2026 school year. */
export const officerGroups: OfficerGroup[] = [
  {
    title: "Chapter adviser",
    rows: [
      [
        {
          role: "Adviser",
          name: "Melie Jim Sarmiento",
          yearLevel: "Faculty",
          hobbies: ["Singing", "Dancing", "Chatting"],
          future: "CIO",
          motto: "Try and try until the end.",
        },
      ],
    ],
  },
  {
    title: "Executive board",
    rows: [
      [
        {
          role: "President",
          name: "Aldrin Noel Bandoy",
          yearLevel: "3rd Year",
          hobbies: ["Singing", "Volleyball", "Valo"],
          future: "Cloud Engineer / UI Designer / Game Dev",
          motto: "Do it scared.",
        },
      ],
      [
        {
          role: "VP Internal",
          name: "Louiegie Roldan",
          yearLevel: "3rd Year",
          hobbies: ["Gaming", "Reading", "Sleeping"],
          future: "QA / Game Dev / Cyber Security Analyst / Penetration Tester",
          motto: "What matters the most is having fun in what you do while having enough sleep.",
        },
        {
          role: "VP External",
          name: "Euwin Johnmiel Leongsun",
          yearLevel: "3rd Year",
          hobbies: ["Coding", "Gaming", "Movies"],
          future: "CEO / AI & Machine Learning Engineer / Backend Dev",
          motto: "You never know until you try.",
        },
      ],
      [
        {
          role: "Secretary",
          name: "Amir Jo-Hanz Lopez",
          yearLevel: "3rd Year",
          hobbies: ["Gaming", "Graphic Design", "Cooking"],
          future: "Gastosera!",
          motto: "You don't have to be great to start, but you have to start to be great.",
        },
        {
          role: "Treasurer",
          name: "Lixter Niño Dinawanao",
          yearLevel: "3rd Year",
          hobbies: ["Gaming", "Music", "UI Design"],
          future: "Game Dev / Cyber Security Analyst",
          motto: "I put the “pro” in procastination.",
        },
        {
          role: "Auditor",
          name: "Sean Kirby Reales",
          yearLevel: "3rd Year",
          hobbies: ["Gaming", "Reading", "Movies"],
          future: "Full Stack / Game Dev / Cyber Security Analyst",
          motto: "There's no prize to perfection, only an end to pursuit.",
        },
      ],
    ],
  },
  {
    title: "Standing committees",
    rows: [
      [
        {
          role: "Dir. of Memberships",
          name: "Clarissa Mae Mistica",
          yearLevel: "2nd Year",
          hobbies: ["Movies", "Music", "Doodling"],
          future: "Cyber Security Analyst",
          motto: "Everything's better in Pink!",
        },
        {
          role: "Dir. of Special Projects",
          name: "Maria Alpha Shamira Valenzuela",
          yearLevel: "4th Year",
          hobbies: ["Movies", "Music"],
          future: "Devops Engineer",
          motto: "We can't choose where we come from, but we can choose where we go from there.",
        },
        {
          role: "Dir. of Public Relations",
          name: "Garnette Kyle Valenzuela",
          yearLevel: "3rd Year",
          hobbies: ["Music", "Random Sidequests", "Motorcycling"],
          future: "Backend Dev",
          motto: "Be thirsty for adventure.",
        },
      ],
    ],
  },
  {
    title: "Specialized team",
    rows: [
      [
        {
          role: "Social Media Manager",
          name: "Mark Andrew Mateo",
          yearLevel: "3rd Year",
          hobbies: ["Writing", "Photography", "Music"],
          future: "Front End / Full Stack Developer / Web Archivist",
          motto: "Deterritorialize yourself from the production of endless desires.",
        },
        {
          role: "Head of Software Development",
          name: "Laureano Vincent Palanas",
          yearLevel: "3rd Year",
          hobbies: ["Volleyball", "GameDev", "Playing KB & Bass"],
          future: "Full Stack / Game Dev / UX Design",
          motto: "I'm not number one in anything at this point in time. But that's not a reason to quit, nor is it an excuse.",
        },
        {
          role: "Head of Competitive Programming",
          name: "John Gabrielle Valencerina",
          yearLevel: "3rd Year",
          hobbies: ["Eating", "Sleeping", "Osu"],
          future: "Full Stack Dev",
          motto: "Whatever you do, keep moving.",
        },
      ],
    ],
  },
  {
    title: "Year level representatives",
    rows: [
      [
        {
          role: "4th Year Representative",
          name: "Shanice Anne Tabuyo",
          yearLevel: "4th Year",
          hobbies: ["Pokemon Go", "Beyblades", "Reading"],
          future: "Pokemon Trainer na napilitang maging Network Engineer",
          motto: "Bloom where you are planted.",
        },
        {
          role: "3rd Year Representative",
          name: "Gilme Sheen Mamauag",
          yearLevel: "3rd Year",
          hobbies: ["Singing", "Playing instruments", "Volunteering"],
          future: "To become a successful woman in tech na may time pa rin for da world",
          motto: "Dream like Icarus, but learn from the fall.",
        },
        {
          role: "2nd Year Representative",
          name: "Rhei Christoffe San Juan",
          yearLevel: "2nd Year",
          hobbies: ["Sleeping", "Eating", "Watching"],
          future: "Hindi natin hawak ang panahon.",
          motto: "Never expect.",
        },
        {
          role: "1st Year Representative",
          name: "Alexa Jhoanne Brosoto",
          yearLevel: "1st Year",
          hobbies: ["Drawing", "Cafe Hunting", "Reading"],
          future: "Wala, gusto ko lang yumaman at mag-travel",
          motto: "Even if you look down on me, you can't judge me.",
        },
      ],
    ],
  },
];
