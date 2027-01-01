import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { type RefObject, useEffect, useRef, useState } from "react";

import type { GalleryImage } from "~/data/gallery";

/** Every so often, one of the frames on screen fades to another image. */
const CHANGE_EVERY_MS = 1600;
const FADE_SECONDS = 0.9;

/**
 * Which image each frame shows. While the frames, the children of the list,
 * are on screen, they take turns fading to the next one of `images`. With a
 * few images there are fewer frames, so there is always one to fade to.
 */
export function useChangingImages(
  listRef: RefObject<HTMLUListElement | null>,
  images: GalleryImage[],
  maxFrames: number,
) {
  const frameCount = Math.min(maxFrames, Math.max(1, images.length - 1));
  const [shown, setShown] = useState(() =>
    Array.from({ length: frameCount }, (_, index) => index),
  );
  const nextImage = useRef(frameCount);
  const lastFrame = useRef(-1);
  const isInView = useInView(listRef);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;
    if (images.length <= frameCount) return;

    let isCancelled = false;
    const timeout = setTimeout(async () => {
      // Take turns through the whole list, skipping images already on show.
      let imageIndex = nextImage.current % images.length;
      while (shown.includes(imageIndex)) {
        imageIndex = (imageIndex + 1) % images.length;
      }
      nextImage.current = imageIndex + 1;

      // Load it first, so the frame never fades to an empty image.
      const image = new Image();
      image.src = images[imageIndex].src;
      const isLoaded = await image.decode().then(
        () => true,
        () => false,
      );
      if (isCancelled) return;

      const frames = Array.from(listRef.current?.children ?? []);
      const candidates = frames.flatMap((frame, index) => {
        const { top, bottom } = frame.getBoundingClientRect();
        const isOnScreen =
          bottom > 0 &&
          top < window.innerHeight &&
          getComputedStyle(frame).visibility === "visible";
        return isOnScreen && index !== lastFrame.current ? [index] : [];
      });
      const frame = candidates[Math.floor(Math.random() * candidates.length)];
      const canChange = isLoaded && frame !== undefined;
      lastFrame.current = canChange ? frame : -1;

      // A new array, even without a change, starts the next turn.
      setShown(
        shown.map((current, index) =>
          canChange && index === frame ? imageIndex : current,
        ),
      );
    }, CHANGE_EVERY_MS);

    return () => {
      isCancelled = true;
      clearTimeout(timeout);
    };
  }, [frameCount, images, isInView, listRef, prefersReducedMotion, shown]);

  return shown.map((index) => images[index]);
}

/** Fills its parent, and fades when it gets another image. */
export function FadingImage({ image }: { image: GalleryImage }) {
  return (
    <AnimatePresence initial={false}>
      <motion.img
        key={image.src}
        src={image.src}
        alt={image.alt}
        loading="lazy"
        style={{ objectPosition: image.position }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        // Stays solid underneath until the new image covers it.
        exit={{ opacity: 0, transition: { delay: FADE_SECONDS, duration: 0 } }}
        transition={{ duration: FADE_SECONDS }}
        className="absolute inset-0 size-full object-cover"
      />
    </AnimatePresence>
  );
}
