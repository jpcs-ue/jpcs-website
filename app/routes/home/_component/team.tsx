import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { type ReactNode, useRef } from "react";

import { PixelButton } from "~/components/pixel-button";
import "~/components/pixel-corners.css";
import { usePixelLight } from "~/components/pixel-light";
import { home } from "~/data/content";
import { type TeamMember, teamMembers } from "~/data/team";

import "./team.css";

const { team } = home;

type Part = "photo" | "name" | "role" | "year" | "hobbies" | "career" | "motto";

type Arrangement = {
  /** Places the parts on the grid, in team.css. */
  className: string;
  /**
   * Extra distance each part moves against the page, in percent of the shorter
   * side of the screen. Above 0 is faster and looks closer, below 0 is slower. All parts
   * are in place when the person is in the middle of the screen.
   */
  drifts: Record<Part, number>;
  photoColor: string;
  /** Light that follows the pointer behind the person, from weak to strong. */
  lightColors: string[];
};

/** One for each person. More people start again from the first. */
const arrangements: Arrangement[] = [
  {
    className: "team-member-left",
    drifts: { photo: -8, name: 5, role: 14, year: 30, hobbies: 20, career: 36, motto: 26 },
    photoColor: "bg-[#be1e2d] text-[#a81522]",
    lightColors: ["#d63a2b", "#f05a28", "#faae40"],
  },
  {
    className: "team-member-right",
    drifts: { photo: -8, name: 5, role: 28, year: 14, hobbies: 34, career: 20, motto: 26 },
    photoColor: "bg-[#faae40] text-[#f8a12a]",
    lightColors: ["#fdc65f", "#ffe14d", "#fff3b0"],
  },
  {
    className: "team-member-center",
    drifts: { photo: -8, name: 5, role: 16, year: 32, hobbies: 24, career: 38, motto: 14 },
    photoColor: "bg-[#f05a28] text-[#e54e1c]",
    lightColors: ["#f7854a", "#faae40", "#ffe14d"],
  },
];

/** Three people, each with a photo and scattered cards about them. */
export function Team() {
  return (
    <section aria-labelledby="team-heading" className="team">
      <div data-fade-pointer className="text-center">
        <h2 id="team-heading" className="team-heading text-brand">
          {team.title}
        </h2>
        <p className="mt-4 text-lg text-muted md:text-xl">{team.description}</p>
      </div>
      {teamMembers.map((member, index) => (
        <Member
          key={member.photo.src}
          member={member}
          arrangement={arrangements[index % arrangements.length]}
        />
      ))}
      <div className="flex justify-center">
        <PixelButton to={team.link.to} hasArrow>
          {team.link.label}
        </PixelButton>
      </div>
    </section>
  );
}

type MemberProps = { member: TeamMember; arrangement: Arrangement };

function Member({ member, arrangement }: MemberProps) {
  const ref = useRef<HTMLElement>(null);
  // 0 when the person enters the screen, 1 when they have left.
  const { scrollYProgress: progress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const { className, drifts, photoColor, lightColors } = arrangement;
  const { labels } = team;

  return (
    <article ref={ref} className={`team-member ${className}`}>
      <Drift part="name" drift={drifts.name} progress={progress}>
        <h3 className="team-name-text">{member.name}</h3>
      </Drift>
      <Drift part="photo" drift={drifts.photo} progress={progress}>
        <Photo
          photo={member.photo}
          color={photoColor}
          lightColors={lightColors}
        />
      </Drift>
      <Drift part="role" drift={drifts.role} progress={progress}>
        <Card label={labels.role} color="bg-[#be1e2d] text-white">
          {member.role}
        </Card>
      </Drift>
      <Drift part="year" drift={drifts.year} progress={progress}>
        <Card label={labels.yearLevel} color="bg-[#ffe14d] text-[#18181b]">
          {member.yearLevel}
        </Card>
      </Drift>
      <Drift part="hobbies" drift={drifts.hobbies} progress={progress}>
        <Card label={labels.hobbies} color="bg-[#faae40] text-[#18181b]">
          {member.hobbies.join(", ")}
        </Card>
      </Drift>
      <Drift part="career" drift={drifts.career} progress={progress}>
        <Card label={labels.futureCareer} color="bg-[#27272a] text-white">
          {member.futureCareer}
        </Card>
      </Drift>
      <Drift part="motto" drift={drifts.motto} progress={progress}>
        <Card label={labels.motto} color="bg-[#f4f4f5] text-[#18181b]">
          <q>{member.motto}</q>
        </Card>
      </Drift>
    </article>
  );
}

type DriftProps = {
  part: Part;
  drift: number;
  progress: MotionValue<number>;
  children: ReactNode;
};

/** A part of the arrangement that scrolls at its own speed. */
function Drift({ part, drift, progress, children }: DriftProps) {
  const y = useTransform(progress, [0, 1], [`${drift}vmin`, `${-drift}vmin`]);

  return (
    <motion.div
      className={`team-part team-${part}`}
      // Faster parts look closer, so they pass in front of slower ones.
      style={{ y, zIndex: drift + 100 }}
    >
      {children}
    </motion.div>
  );
}

type CardProps = { label: string; color: string; children: ReactNode };

function Card({ label, color, children }: CardProps) {
  return (
    <>
      <Shadow />
      <div className={`pixel-corners relative p-4 md:p-6 ${color}`}>
        <p className="font-mono text-sm tracking-widest uppercase md:text-base">
          {label}
        </p>
        <p className="mt-1 font-title text-lg text-balance md:text-2xl">
          {children}
        </p>
      </div>
    </>
  );
}

type PhotoProps = {
  photo: TeamMember["photo"];
  color: string;
  lightColors: string[];
};

function Photo({ photo, color, lightColors }: PhotoProps) {
  const { canvasRef, moveLight, turnOff } = usePixelLight({
    colors: lightColors,
    pixelSize: 8,
    radius: 260,
  });

  return (
    <>
      <Shadow />
      <div
        onPointerEnter={moveLight}
        onPointerMove={moveLight}
        onPointerLeave={turnOff}
        className={`pixel-corners relative aspect-4/5 ${color}`}
      >
        <div aria-hidden="true" className="pixel-shadow absolute inset-0" />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute top-0 left-0 size-0 max-w-none [image-rendering:pixelated]"
        />
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-x-0 bottom-0 h-[92%] w-full object-contain object-bottom"
        />
      </div>
    </>
  );
}

function Shadow() {
  return (
    <div
      aria-hidden="true"
      className="pixel-corners pixel-shadow absolute inset-0 translate-2 text-[#8a070a]"
    />
  );
}
