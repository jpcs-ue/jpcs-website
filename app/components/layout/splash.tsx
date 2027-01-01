import {
  type AnimationEvent,
  createContext,
  type CSSProperties,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import "../css/splash.css";

type Phase = "drawing" | "shrinking" | "fading" | "done";

/** The page is shown after this long, even if something is still loading. */
const MAX_WAIT_MS = 10_000;

/** Stays true until the next full page load, so page changes skip the intro. */
let hasPlayed = false;

const ContentVisible = createContext(true);

/** False while the intro still covers the page. */
export function useContentVisible() {
  return useContext(ContentVisible);
}

/** Resolves when the logo is drawn. The loading ring never ends, so skip it. */
function logoDrawn(splash: Element) {
  const drawing = splash
    .getAnimations({ subtree: true })
    .filter(
      (animation) =>
        animation instanceof CSSAnimation &&
        ["splash-draw", "splash-pixel"].includes(animation.animationName),
    );

  return Promise.allSettled(drawing.map((animation) => animation.finished));
}

async function pageLoaded() {
  if (document.readyState !== "complete") {
    await new Promise((resolve) =>
      window.addEventListener("load", resolve, { once: true }),
    );
  }
  await document.fonts.ready;
}

/** Plays the logo intro over its children on every full page load. */
export function SplashProvider({ children }: { children: ReactNode }) {
  const splashRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>(hasPlayed ? "done" : "drawing");

  useEffect(() => {
    const splash = splashRef.current;
    if (!splash) return;

    let cancelled = false;
    const leave = () => {
      if (cancelled || hasPlayed) return;
      hasPlayed = true;
      setPhase("shrinking");
    };

    void Promise.all([logoDrawn(splash), pageLoaded()]).then(leave);
    const timeout = setTimeout(
      leave,
      Math.max(0, MAX_WAIT_MS - performance.now()),
    );

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, []);

  function handleAnimationEnd({ animationName }: AnimationEvent) {
    if (animationName === "splash-shrink") setPhase("fading");
    if (animationName === "splash-fade") setPhase("done");
  }

  return (
    <ContentVisible value={phase === "fading" || phase === "done"}>
      {phase !== "done" && (
        <div
          ref={splashRef}
          className="splash"
          data-phase={phase}
          aria-hidden="true"
          onAnimationEnd={handleAnimationEnd}
        >
          <SplashLogo />
        </div>
      )}
      {children}
    </ContentVisible>
  );
}

// Which cells of a 16 by 16 grid over the logo flash as pixels.
const pixelRows = [
  "#####...........",
  "#...............",
  "....#.##.#.##.#.",
  "#......####..#..",
  "..###..###...#..",
  "..#.###...##.#..",
  "..#...##...#....",
  "..##...#...###..",
  "#.##.#.##.#.##.#",
  "..#.##.###.##...",
  "..#..##.###..#..",
  "..#..##..#..##.#",
  "..#.#.##.#.#....",
  "#.##...#####....",
  ".............#..",
  "...........#####",
];
const pixelSize = 32;
const pixelColors = ["#f05a28", "#faae40", "#be1e2d", "#f58534"];

const pixels = pixelRows.flatMap((row, y) =>
  [...row].flatMap((cell, x) =>
    cell === "#"
      ? {
          x: x * pixelSize,
          y: y * pixelSize,
          color: pixelColors[(x * 3 + y * 5) % pixelColors.length],
          // Looks random, but the server and browser must agree on it.
          delay: ((x * 7 + y * 13) % 17) * 0.07,
        }
      : [],
  ),
);

/** Style for a line that starts at `delay` and takes `duration` seconds. */
function timing(delay: number, duration: number) {
  return {
    pathLength: 1,
    className: "splash-line",
    style: {
      "--delay": `${delay}s`,
      "--duration": `${duration}s`,
    } as CSSProperties,
  };
}

/** The same shapes as public/logo.svg, plus the pixels and loading ring. */
function SplashLogo() {
  return (
    <svg
      viewBox="-144 -144 800 800"
      fill="none"
      strokeWidth="28"
      className="splash-logo"
    >
      <defs>
        <Gradient id="splash-frame" x1={64} x2={448} from="#be1e2d" to="#990a0d" />
        <Gradient id="splash-tree" x1={102} x2={413} />
        <Gradient id="splash-top" x1={0} x2={156} />
        <Gradient id="splash-bottom" x1={356} x2={512} />
      </defs>

      <g className="splash-ring" stroke="#f58534" strokeWidth="4">
        <circle cx="256" cy="256" r="385" opacity="0.2" />
        <circle
          className="splash-ring-arc"
          cx="256"
          cy="256"
          r="385"
          pathLength="1"
          strokeDasharray="0.25 0.75"
          strokeLinecap="round"
        />
      </g>

      <g stroke="url(#splash-tree)">
        <path
          d="M192 318C146 313 115.5 289 115.5 248.5C115.5 210 146 180.8 187 180.8C199 181 204 180 210 167C222 142 247 127 277 127C320 127 355 160 357 200C357.5 210 363 214 372 219C389 229 399 245 399 264C399 294 378 315.5 349 315.5C343 315.5 338 314 334 312"
          {...timing(0.9, 0.8)}
        />
        <g strokeWidth="26">
          <path
            d="M233 434V405C233 393 229 388 219 388C203 388 195.5 382 195.5 365V313"
            {...timing(0.5, 0.4)}
          />
          <path d="M263 434V244" {...timing(0.5, 0.4)} />
          <path
            d="M263 408C263 394 265 388 272 381L308 343"
            {...timing(0.6, 0.3)}
          />
          <circle cx="195.5" cy="291" r="23" {...timing(0.8, 0.4)} />
          <circle cx="261" cy="222" r="23" {...timing(0.8, 0.4)} />
          <circle cx="318" cy="325.5" r="20" {...timing(0.8, 0.4)} />
        </g>
      </g>
      <g stroke="url(#splash-frame)">
        <path d="M142 78H411A23 23 0 0 1 434 101V370" {...timing(0.2, 0.7)} />
        <path d="M78 142V411A23 23 0 0 0 101 434H370" {...timing(0.2, 0.7)} />
      </g>
      <rect
        x="14"
        y="14"
        width="128"
        height="128"
        rx="8"
        stroke="url(#splash-top)"
        {...timing(0, 0.5)}
      />
      <rect
        x="370"
        y="370"
        width="128"
        height="128"
        rx="8"
        stroke="url(#splash-bottom)"
        {...timing(0.7, 0.5)}
      />

      {pixels.map(({ x, y, color, delay }) => (
        <rect
          key={`${x}-${y}`}
          className="splash-pixel"
          x={x}
          y={y}
          width={pixelSize}
          height={pixelSize}
          fill={color}
          style={{ "--delay": `${delay.toFixed(2)}s` } as CSSProperties}
        />
      ))}
    </svg>
  );
}

type GradientProps = {
  id: string;
  x1: number;
  x2: number;
  from?: string;
  to?: string;
};

function Gradient({
  id,
  x1,
  x2,
  from = "#f05a28",
  to = "#faae40",
}: GradientProps) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} x2={x2}>
      <stop stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
}
