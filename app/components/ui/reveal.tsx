import { motion, useInView } from "motion/react";
import { type ReactNode, useRef } from "react";

import { useContentVisible } from "~/components/layout/splash";

type RevealProps = {
  children: ReactNode;
  /** Seconds to wait before starting, for staggering neighbors. */
  delay?: number;
  /** Set to false to only slide, so the content is readable from the start. */
  fade?: boolean;
  className?: string;
};

/** Animates its content in the first time the visitor can see it. */
export function Reveal({
  children,
  delay = 0,
  fade = true,
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const isContentVisible = useContentVisible();
  const hidden = { opacity: fade ? 0 : 1, y: 24 };

  return (
    <motion.div
      ref={ref}
      data-animated
      initial={hidden}
      animate={isInView && isContentVisible ? { opacity: 1, y: 0 } : hidden}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
