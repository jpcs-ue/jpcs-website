import { motionValue, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef } from "react";

import "~/components/pixel-corners.css";
import { usePixelLight } from "~/components/pixel-light";
import { home, type Value } from "~/data/content";

import { createOrbitPath } from "./orbit-path";
import { createDrawing, PixelDrawing } from "./pixel-drawing";
import "./values.css";

const { values } = home;

/** Share of the scroll distance between one card in front and the next. */
const CARD_SPACING = 0.13;
/** Height of the orbit, from the middle, compared to the stage. */
const ORBIT_HEIGHT = 0.3;
/** Size of a card at the back and at the front. */
const BACK_SCALE = 0.65;
const FRONT_SCALE = 1.05;

const colors = { r: "#be1e2d", o: "#f05a28", y: "#ffe14d", g: "#52525b" };

const drawings = {
  calculator: createDrawing(
    [
      "rrrrrrrrrrrr",
      "ryyyyyyyyyyr",
      "ryyyyyyyyyyr",
      "rrrrrrrrrrrr",
      "rroorooroorr",
      "rroorooroorr",
      "rrrrrrrrrrrr",
      "rroorooroorr",
      "rroorooroorr",
      "rrrrrrrrrrrr",
      "rroorooryyrr",
      "rroorooryyrr",
      "rrrrrrrrrrrr",
    ],
    colors,
  ),
  target: createDrawing(
    [
      "....ooooo....",
      "..ooooooooo..",
      ".ooorrrrrooo.",
      ".oorrrrrrroo.",
      "oorrryyyrrroo",
      "oorryyyyyrroo",
      "oorryyryyrroo",
      "oorryyyyyrroo",
      "oorrryyyrrroo",
      ".oorrrrrrroo.",
      ".ooorrrrrooo.",
      "..ooooooooo..",
      "....ooooo....",
    ],
    colors,
  ),
  cap: createDrawing(
    [
      "......rrrr......",
      "....rrrrrrrr....",
      "..rrrrrrrrrrrr..",
      "rrrrrrrrrrrrrrrr",
      "..rrrrrrrrrrrr.o",
      "....rrrrrrrr...o",
      "...g..rrrr..g..o",
      "...ggg....ggg..o",
      "...gggggggggg..y",
      "....gggggggg..yy",
      "......gggg....yy",
    ],
    colors,
  ),
};

/** The drawings on the cards are always complete. */
const complete = motionValue(1);

/** The title stays pinned while the cards revolve around it with scrolling. */
export function Values() {
  const { sectionRef, stageRef } = useOrbit();

  return (
    // data-red-section gives the pointer pixels a dark color here.
    <section
      ref={sectionRef}
      data-red-section
      aria-labelledby="values-heading"
      className="values"
    >
      <div aria-hidden="true" className="values-background">
        <div className="values-dots" />
      </div>
      <div ref={stageRef} className="values-stage">
        <canvas aria-hidden="true" className="values-path" />
        <div data-fade-pointer className="values-title">
          <h2 id="values-heading">
            {values.titleLines.map((line) => (
              <span key={line} className="values-title-line">
                {/* The space separates the lines for screen readers. */}
                {line}{" "}
              </span>
            ))}
          </h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-2 w-24 bg-[#ffe14d]" />
        </div>
        <ul className="values-cards">
          {values.items.map((item) => (
            <Card key={item.title} {...item} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Card({ drawing, title, description }: Value) {
  const { canvasRef, moveLight, turnOff } = usePixelLight({
    colors: ["#ffedd0", "#fdd08f", "#faae40"],
    pixelSize: 8,
    radius: 160,
  });

  return (
    <li className="values-card">
      <div
        aria-hidden="true"
        className="pixel-corners pixel-shadow absolute inset-0 translate-2 text-[#8a070a]"
      />
      {/* Inside the part that moves, because moving cut corners is slow. */}
      <div
        data-pixel-hover
        onPointerEnter={moveLight}
        onPointerMove={moveLight}
        onPointerLeave={turnOff}
        className="values-card-content pixel-corners relative flex h-full flex-col items-center bg-white p-5 text-center text-[#18181b] md:p-7"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute top-0 left-0 size-0 max-w-none [image-rendering:pixelated]"
        />
        <PixelDrawing
          drawing={drawings[drawing]}
          progress={complete}
          className="values-drawing relative"
        />
        <h3 className="relative mt-3 text-xl md:mt-4 md:text-2xl">{title}</h3>
        <p className="relative mt-1 text-sm text-balance md:mt-2 md:text-base">
          {description}
        </p>
      </div>
    </li>
  );
}

/** Moves the cards along an ellipse around the middle of the stage. */
function useOrbit() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  // Covers the time that the section slides in and out too, so the cards are
  // already moving when the stage gets pinned and never stand still.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    const title = stage?.querySelector<HTMLElement>(".values-title");
    const path = stage?.querySelector<HTMLCanvasElement>(".values-path");
    if (!stage || !title || !path || prefersReducedMotion) return;

    const cards = Array.from(
      stage.querySelectorAll<HTMLElement>(".values-card"),
    );
    let radiusX = 0;
    let radiusY = 0;
    let drawPath: ReturnType<typeof createOrbitPath> | undefined;

    const paint = () => {
      const angles = cards.map((_, index) => {
        // The middle card is in front halfway. At angle 0 a card is in front.
        const turn =
          (scrollYProgress.get() - 0.5) / CARD_SPACING -
          (index - (cards.length - 1) / 2);
        return (turn / cards.length) * Math.PI * 2;
      });
      drawPath?.(angles);

      cards.forEach((card, index) => {
        const angle = angles[index];
        const x = -Math.sin(angle) * radiusX;
        // From -1 at the back to 1 in front.
        const depth = Math.cos(angle);
        const scale =
          BACK_SCALE + ((depth + 1) / 2) * (FRONT_SCALE - BACK_SCALE);

        card.style.transform =
          `translate(-50%, -50%) translate(${x}px, ${depth * radiusY}px) scale(${scale})`;
        // The title is at 0, so cards pass behind and in front of it.
        card.style.zIndex = String(Math.round(depth * 100));
      });
    };

    const resize = () => {
      const cardWidth = cards[0]?.offsetWidth ?? 0;
      const besideTitle = title.offsetWidth / 2 + cardWidth * 0.45;
      const insideScreen = stage.clientWidth / 2 - cardWidth / 2 - 16;
      // On phones the cards swing past the edge, to stay clear of the title.
      radiusX = Math.max(besideTitle, Math.min(insideScreen, 540));
      const cardHeight = Math.max(...cards.map((card) => card.offsetHeight));
      radiusY = Math.min(
        stage.clientHeight * ORBIT_HEIGHT,
        // Keeps the card in front, with its shadow, inside the screen.
        stage.clientHeight / 2 - (cardHeight * FRONT_SCALE) / 2 - 20,
      );
      drawPath = createOrbitPath(path, {
        width: stage.clientWidth,
        height: stage.clientHeight,
        radiusX,
        radiusY,
      });
      paint();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    // The title and cards change size when their fonts load.
    resizeObserver.observe(title);
    for (const card of cards) resizeObserver.observe(card);
    const stop = scrollYProgress.on("change", paint);
    return () => {
      resizeObserver.disconnect();
      stop();
      for (const card of cards) card.removeAttribute("style");
    };
  }, [scrollYProgress, prefersReducedMotion]);

  return { sectionRef, stageRef };
}
