import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { HIDDEN, pixelPaths } from "~/components/pixel/pixel-transition";
import { useContentVisible } from "~/components/layout/splash";
import { home } from "~/data/content";

import "../css/hero-description.css";

const { description, descriptionStart, descriptionWords } = home.hero;

/** How long each word stays, and how long the change to the next one takes. */
const HOLD_MS = 2200;
const CHANGE_SECONDS = 0.9;
/** Repeats when there are more words than colors. */
const wordColors = ["text-[#a16207]", "text-accent", "text-ink"];

/** The sentence under the title. Its last word keeps changing, in pixels. */
export function HeroDescription() {
  const wordsRef = useRef<HTMLSpanElement>(null);
  const pixelsRef = useRef<HTMLSpanElement>(null);
  const currentIndex = useRef(0);
  const isContentVisible = useContentVisible();
  const isInView = useInView(wordsRef);
  const prefersReducedMotion = useReducedMotion();
  const isRunning = isContentVisible && isInView && !prefersReducedMotion;

  useEffect(() => {
    const container = wordsRef.current;
    const pixels = pixelsRef.current;
    if (!isRunning || !container || !pixels) return;

    const words = container.querySelectorAll<HTMLElement>("[data-word]");
    let timeout: ReturnType<typeof setTimeout>;
    let animation: ReturnType<typeof animate> | undefined;

    function showCurrentWord() {
      words.forEach((word, index) => {
        word.style.clipPath = index === currentIndex.current ? "none" : HIDDEN;
      });
      pixels!.style.clipPath = HIDDEN;
    }

    function changeWord() {
      const oldWord = words[currentIndex.current];
      currentIndex.current = (currentIndex.current + 1) % words.length;
      const newWord = words[currentIndex.current];
      const width = container!.offsetWidth;
      const height = container!.offsetHeight;
      const seed = currentIndex.current + 1;

      animation = animate(0, 1, {
        duration: CHANGE_SECONDS,
        ease: "linear",
        onUpdate: (progress) => {
          const paths = pixelPaths(width, height, progress, seed);
          oldWord.style.clipPath = paths.before;
          newWord.style.clipPath = paths.after;
          pixels!.style.clipPath = paths.pixels;
        },
        onComplete: () => {
          showCurrentWord();
          timeout = setTimeout(changeWord, HOLD_MS);
        },
      });
    }

    timeout = setTimeout(changeWord, HOLD_MS);
    return () => {
      clearTimeout(timeout);
      animation?.stop();
      showCurrentWord();
    };
  }, [isRunning]);

  return (
    <>
      <span className="sr-only">{description}</span>
      <span aria-hidden="true" className="hero-description-moving">
        {descriptionStart}
        <span ref={wordsRef} className="hero-description-words">
          {descriptionWords.map((word, index) => (
            <span
              key={word}
              data-word
              className={wordColors[index % wordColors.length]}
              style={{ clipPath: index === 0 ? "none" : HIDDEN }}
            >
              {word}
            </span>
          ))}
          <span
            ref={pixelsRef}
            className="hero-description-pixels"
            style={{ clipPath: HIDDEN }}
          />
        </span>
      </span>
      <span aria-hidden="true" className="hero-description-static">
        {description}
      </span>
    </>
  );
}
