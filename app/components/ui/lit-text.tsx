import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

import "../css/lit-text.css";

type LitTextProps = { children: string; className?: string };

/** A paragraph that lights up word by word on its way up the screen. */
export function LitText({ children, className }: LitTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.5"],
  });
  const words = children.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <Word
          key={index}
          index={index}
          count={words.length}
          progress={scrollYProgress}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

type WordProps = {
  children: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
};

function Word({ children, index, count, progress }: WordProps) {
  // Each word starts a little before the previous one is done.
  const start = index / (count + 3);
  const end = (index + 4) / (count + 3);
  const opacity = useTransform(progress, [start, end], [0.25, 1]);

  return (
    <>
      <motion.span style={{ opacity }} className="lit-word">
        {children}
      </motion.span>{" "}
    </>
  );
}
