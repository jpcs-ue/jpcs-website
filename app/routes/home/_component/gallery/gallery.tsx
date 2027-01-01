import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { type CSSProperties, useRef } from "react";

import "~/components/css/pixel-corners.css";
import { home } from "~/data/content";
import { galleryImages, type GalleryImage } from "~/data/gallery";

import { FadingImage, useChangingImages } from "../shared/changing-images";
import "../css/gallery.css";

const { gallery } = home;

type Place = {
  side: "left" | "right";
  /** Distance from that side, and from the top of the section. */
  offset: string;
  top: string;
  /** Share of the screen width on large screens. Phones show it larger. */
  width: number;
  aspectRatio: string;
  /**
   * Extra distance it moves against the page, in percent of the screen
   * height. Above 0 is faster than the page and looks closer, below 0 is
   * slower and looks further away.
   */
  drift: number;
};

/** One frame each. */
const places: Place[] = [
  { side: "left", offset: "4%", top: "14%", width: 22, aspectRatio: "4 / 3", drift: 45 },
  { side: "right", offset: "5%", top: "10%", width: 28, aspectRatio: "4 / 3", drift: 110 },
  { side: "left", offset: "25%", top: "36%", width: 13, aspectRatio: "1", drift: -70 },
  { side: "right", offset: "26%", top: "47%", width: 15, aspectRatio: "3 / 4", drift: 10 },
  { side: "left", offset: "3%", top: "56%", width: 30, aspectRatio: "4 / 3", drift: 120 },
  { side: "right", offset: "4%", top: "60%", width: 18, aspectRatio: "4 / 3", drift: -55 },
  { side: "left", offset: "28%", top: "80%", width: 17, aspectRatio: "3 / 4", drift: 60 },
  { side: "right", offset: "12%", top: "90%", width: 24, aspectRatio: "4 / 3", drift: 100 },
];

/** Scattered frames that pass a pinned title, each at its own speed. */
export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const shownImages = useChangingImages(
    listRef,
    galleryImages,
    places.length,
  );
  // 0 when the section enters the screen, 1 when it has left.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={ref} aria-labelledby="gallery-heading" className="gallery">
      <div className="gallery-pinned">
        <header data-fade-pointer className="px-4 text-center">
          <p className="font-mono text-lg tracking-[0.2em] text-accent uppercase md:text-2xl">
            {gallery.eyebrow}
          </p>
          <h2 id="gallery-heading" className="gallery-heading mt-3 text-brand">
            {gallery.title}
          </h2>
        </header>
      </div>
      <ul ref={listRef} className="gallery-images">
        {shownImages.map((image, frameIndex) => (
          <Frame
            key={frameIndex}
            image={image}
            place={places[frameIndex]}
            progress={scrollYProgress}
          />
        ))}
      </ul>
    </section>
  );
}

type FrameProps = {
  image: GalleryImage;
  place: Place;
  progress: MotionValue<number>;
};

function Frame({ image, place, progress }: FrameProps) {
  const { side, offset, top, width, aspectRatio, drift } = place;
  const y = useTransform(
    progress,
    (value) => `calc(${drift * (1 - 2 * value)} * var(--svh))`,
  );

  return (
    <motion.li
      className="gallery-frame pixel-corners"
      style={{
        y,
        top,
        aspectRatio,
        // Faster images look closer, so they pass in front of slower ones.
        zIndex: drift + 100,
        ...({ [side]: offset, "--width": width } as CSSProperties),
      }}
    >
      <FadingImage image={image} />
    </motion.li>
  );
}
