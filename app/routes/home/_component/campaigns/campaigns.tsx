import { useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef } from "react";

import { noise } from "~/components/pixel/dither";
import "~/components/css/pixel-corners.css";
import { Reveal } from "~/components/ui/reveal";
import { home } from "~/data/content";
import { eventImages } from "~/data/event-images";

import "../css/campaigns.css";
import { FadingImage, useChangingImages } from "../shared/changing-images";
import {
  closeFront,
  FOLDER_CENTER,
  FOLDER_COLUMNS,
  FOLDER_RATIO,
  FolderBack,
  FolderFront,
} from "./pixel-folder";

const { campaigns } = home;

/** Scroll distance from the grid to inside the folder, in screen heights. */
const FILE_LENGTH = 2.4;
/** Rest at the end, with the folder closed. */
const END_LENGTH = 0.4;
/**
 * When the other things happen: 0 is where the images start to move together,
 * 1 is where the last one is in the folder. They overlap, so nothing waits.
 */
const FOLDER_RISES = [0.25, 0.7];
/** Moves to where it rests with the text below it. */
const FOLDER_SETTLES = [0.4, 1.08];
const FOLDER_CLOSES = [0.86, 1.08];
const LABEL_APPEARS = [1.02, 1.18];

/** More images than this take turns in the same frames. */
const MAX_FRAMES = 12;
/** Images set off at slightly different times, up to this much later. */
const MAX_DELAY = 0.12;

/**
 * Heights of the images compared to their width. Repeats. Most posters are
 * square, so these stay close to it and don't cut off their text.
 */
const ratios = [1, 1.08, 1.04, 1.1, 1.06, 1, 1.1, 1.02, 1.08, 1];
/** How far down each column starts, compared to the width of an image. */
const columnStarts = [0.08, 0, 0.16, 0.06];

/**
 * Images of past events. While scrolling, a wide grid of them moves together
 * and into a folder in one go. Then the folder closes.
 */
export function Campaigns() {
  const listRef = useRef<HTMLUListElement>(null);
  const shownImages = useChangingImages(listRef, eventImages, MAX_FRAMES);
  const { sceneRef, stageRef } = useFolderScene(shownImages.length);

  return (
    <section aria-labelledby="campaigns-heading" className="campaigns">
      <header className="mx-auto max-w-4xl px-4 pt-36 pb-12 text-center md:pt-56 md:pb-20">
        <Reveal>
          <h2 id="campaigns-heading" className="campaigns-heading">
            {campaigns.title}
          </h2>
          <hr aria-hidden="true" className="mx-auto mt-6 h-2 w-24 border-0 bg-[#f05a28]" />
          <p className="mx-auto mt-6 max-w-2xl text-lg text-balance text-muted md:text-xl">
            {campaigns.description}
          </p>
        </Reveal>
      </header>
      <div ref={sceneRef} className="campaigns-scene">
        <div ref={stageRef} className="campaigns-stage">
          <FolderBack className="campaigns-folder" />
          <ul ref={listRef} className="campaigns-images">
            {shownImages.map((image, index) => (
              <li key={index} className="campaigns-image">
                {/* Inside the part that moves, because moving it is slow. */}
                <figure className="pixel-corners relative size-full">
                  <FadingImage image={image} />
                </figure>
              </li>
            ))}
          </ul>
          <FolderFront className="campaigns-folder campaigns-folder-front" />
          <hgroup className="campaigns-label">
            <h3 className="text-2xl text-brand md:text-4xl">
              {campaigns.folder.label}
            </h3>
            <p className="mt-2 text-muted md:mt-3 md:text-lg">
              {campaigns.folder.description}
            </p>
          </hgroup>
        </div>
      </div>
    </section>
  );
}

/** Places the images and the folder on the stage for each scroll position. */
function useFolderScene(imageCount: number) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    const label = stage?.querySelector<HTMLElement>(".campaigns-label");
    const front = stage?.querySelector<SVGElement>(".campaigns-folder-front");
    if (!scene || !stage || !label || !front || prefersReducedMotion) return;

    const images = Array.from(
      stage.querySelectorAll<HTMLElement>(".campaigns-image"),
    );
    const folderParts = Array.from(
      stage.querySelectorAll<SVGElement>(".campaigns-folder"),
    );
    const measure = () =>
      createLayout({
        width: stage.clientWidth,
        height: stage.clientHeight,
        labelHeight: label.offsetHeight,
        imageCount,
      });
    let layout = measure();
    let lastScrolled = -1;

    const paint = () => {
      // How far the scene has scrolled since the stage got pinned.
      const scrolled =
        stage.getBoundingClientRect().top - scene.getBoundingClientRect().top;
      if (scrolled === lastScrolled) return;
      lastScrolled = scrolled;

      const { height, slowdown, folder } = layout;
      const time = (scrolled - slowdown.start) / (height * FILE_LENGTH);
      const closed = ease(partOf(time, FOLDER_CLOSES));
      const settled = ease(partOf(time, FOLDER_SETTLES));
      const shiftX = mix(0, folder.closedX - folder.x, settled);
      const shiftY = mix(0, folder.closedY - folder.y, settled);

      // The grid scrolls along with the page, then gently slows down.
      const slowing = Math.min(
        Math.max(scrolled - slowdown.start, 0),
        slowdown.length,
      );
      const gridScroll =
        Math.min(scrolled, slowdown.start) +
        slowing -
        slowing ** 2 / (2 * slowdown.length);

      layout.images.forEach(({ grid, block, pile, inside, delay }, index) => {
        const part = ease((time - delay) / (1 - MAX_DELAY));
        const along = (key: "x" | "y" | "scale") =>
          curve(grid[key], block[key], pile[key], inside[key], part);
        // The grid's own scrolling matters less as the image leaves it.
        const x = along("x") + shiftX;
        const y = along("y") - gridScroll * (1 - part) ** 3 + shiftY;
        // x and y are the center of the image.
        images[index].style.transform =
          `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${along("scale")})`;
        images[index].style.visibility = closed === 1 ? "hidden" : "visible";
      });

      // The folder comes up from below the screen to meet the images.
      const folderY = mix(
        height * 1.1,
        folder.y,
        ease(partOf(time, FOLDER_RISES)),
      );
      for (const part of folderParts) {
        part.style.transform =
          `translate(${folder.x + shiftX}px, ${folderY + shiftY}px)`;
      }
      closeFront(front, closed);

      const labelPart = ease(partOf(time, LABEL_APPEARS));
      label.style.opacity = String(labelPart);
      label.style.transform =
        `translateY(${folder.labelY + mix(24, 0, labelPart)}px)`;
    };

    const resize = () => {
      layout = measure();
      const { height, slowdown, folder } = layout;
      const lengths = 1 + FILE_LENGTH * LABEL_APPEARS[1] + END_LENGTH;
      scene.style.height = `${slowdown.start + height * lengths}px`;
      layout.images.forEach(({ width, height }, index) => {
        images[index].style.width = `${width}px`;
        images[index].style.height = `${height}px`;
      });
      for (const part of folderParts) part.style.width = `${folder.width}px`;
      lastScrolled = -1;
      paint();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    const stop = scrollY.on("change", paint);
    return () => {
      resizeObserver.disconnect();
      stop();
      scene.style.height = "";
      closeFront(front, 0);
      for (const element of [...images, ...folderParts, label]) {
        element.removeAttribute("style");
      }
    };
  }, [imageCount, scrollY, prefersReducedMotion]);

  return { sceneRef, stageRef };
}

type StageSize = {
  width: number;
  height: number;
  labelHeight: number;
  imageCount: number;
};

/** Where everything goes on a stage of this size, in pixels. */
function createLayout({ width, height, labelHeight, imageCount }: StageSize) {
  const columns = width < 600 ? 2 : 4;
  const gap = width < 768 ? 12 : 20;
  const imageWidth = (width - gap * (columns + 1)) / columns;

  // The grid fills the width. Its columns start at different heights.
  const columnBottoms = columnStarts
    .slice(0, columns)
    .map((start) => start * imageWidth);
  const grid = Array.from({ length: imageCount }, (_, index) => {
    const column = index % columns;
    const imageHeight = imageWidth * ratios[index % ratios.length];
    const top = columnBottoms[column];
    columnBottoms[column] = top + imageHeight + gap;
    return {
      x: gap + column * (imageWidth + gap) + imageWidth / 2,
      y: top + imageHeight / 2,
      height: imageHeight,
    };
  });
  const gridHeight = Math.max(...columnBottoms) - gap;

  // Together, the images fit on the screen and overlap a little.
  const blockScale = Math.min(0.66, (height * 0.95) / gridHeight);

  const folderTarget = Math.min(width * 0.72, height * 0.62, 528);
  const folderWidth =
    Math.max(1, Math.floor(folderTarget / FOLDER_COLUMNS)) * FOLDER_COLUMNS;
  const folderX = (width - folderWidth) / 2;
  const folderY = height / 2 + folderWidth * (0.2 - FOLDER_RATIO / 2);
  // Closed, the folder and the text below it are centered together.
  const labelGap = 24;
  const folderHeight = folderWidth * FOLDER_RATIO;
  const closedX = width / 2 - folderWidth * FOLDER_CENTER;
  const closedY = (height - folderHeight - labelGap - labelHeight) / 2;
  const pileRows = Math.ceil(imageCount / 4);

  // The grid comes to rest about when its middle is on screen. Slowing down
  // takes twice the distance that the grid still moves meanwhile.
  const travel = Math.max(0, (gridHeight - height) / 2);
  const slowdownLength = Math.min(Math.max(travel * 2, height * 0.5), height);

  return {
    height,
    slowdown: {
      start: Math.max(0, travel - slowdownLength / 2),
      length: slowdownLength,
    },
    folder: {
      x: folderX,
      y: folderY,
      width: folderWidth,
      closedX,
      closedY,
      labelY: closedY + folderHeight + labelGap,
    },
    images: grid.map(({ x, y, height: imageHeight }, index) => {
      const fromCenterX = x - width / 2;
      const fromCenterY = y - gridHeight / 2;
      const jitterX = (noise(index, 0, 1) - 0.5) * 0.08 * imageWidth;
      const jitterY = (noise(index, 0, 2) - 0.5) * 0.08 * imageWidth;
      // Four across in the folder on any screen, from -1 to 1.
      const pileColumn = ((index % 4) - 1.5) / 1.5;
      const pileRow =
        pileRows > 1 ? (Math.floor(index / 4) / (pileRows - 1)) * 2 - 1 : 0;
      const nudge = noise(index, 0, 5) - 0.5;

      return {
        width: imageWidth,
        height: imageHeight,
        grid: { x, y, scale: 1 },
        block: {
          x: width / 2 + fromCenterX * blockScale * 0.93 + jitterX,
          y: height / 2 + fromCenterY * blockScale * 0.93 + jitterY,
          scale: blockScale * (1 + noise(index, 0, 3) * 0.06),
        },
        // Sticks out of the folder, with the lower part behind its front.
        pile: {
          x: width / 2 + folderWidth * (pileColumn * 0.36 + nudge * 0.06),
          y: folderY + folderWidth * (0.08 + pileRow * 0.23 + nudge * 0.08),
          scale: (folderWidth * 0.34) / imageWidth,
        },
        // Low enough to disappear behind the closed front.
        inside: {
          x: folderX + folderWidth * (FOLDER_CENTER + pileColumn * 0.2),
          y: folderY + folderWidth * 0.38,
          scale: (folderWidth * 0.34) / imageWidth,
        },
        delay: noise(index, 0, 4) * MAX_DELAY,
      };
    }),
  };
}

/** Limits the value to 0 to 1, with a soft start and end. */
function ease(value: number) {
  const part = Math.min(Math.max(value, 0), 1);
  return part * part * (3 - 2 * part);
}

/** How far `time` is between a start and an end. Can be below 0 or above 1. */
function partOf(time: number, [start, end]: number[]) {
  return (time - start) / (end - start);
}

/**
 * A smooth path from `from` to `to` that bends towards the two points in
 * between without stopping at them (a cubic Bézier curve).
 */
function curve(
  from: number,
  near: number,
  far: number,
  to: number,
  part: number,
) {
  const rest = 1 - part;
  return (
    rest ** 3 * from +
    3 * rest ** 2 * part * near +
    3 * rest * part ** 2 * far +
    part ** 3 * to
  );
}

function mix(from: number, to: number, part: number) {
  return from + (to - from) * part;
}
