import { animate } from "motion/react";
import { type PointerEvent, useEffect, useRef } from "react";
import { Link } from "react-router";

import {
  prefersReducedMotion,
  usePixelLight,
} from "~/components/pixel/pixel-light";
import { PixelLightCanvas } from "~/components/pixel/pixel-light-canvas";
import { PixelShadow } from "~/components/pixel/pixel-shadow";
import { HIDDEN, pixelPaths } from "~/components/pixel/pixel-transition";
import { navigation, site } from "~/data/content";

import { MenuIcon } from "./menu-icon";
import { MenuLink } from "./menu-link";
import { useMenuState } from "./use-menu-state";

const links = [
  navigation.home,
  navigation.about,
  navigation.events,
  navigation.officers,
  navigation.contact,
];

/** Width and height of the menu button, like `size-16`. */
const BUTTON_SIZE = 64;
/** Widths change in steps of this many pixels. */
const STEP = 4;
const CHANGE_SECONDS = 0.5;
/** Links ignore clicks this long, because they open under the pointer. */
const CLICK_DELAY_MS = 400;

/** Lights the stepped edge of a card, and leaves the text on it alone. */
const lightOptions = {
  colors: ["#fdd08f", "#faae40", "#f05a28"],
  pixelSize: 4,
  radius: 130,
  rim: 4,
};

/**
 * The logo and the navigation, each on its own card. On scrolling down, the
 * name slides behind the logo and the links turn into a menu button.
 */
export function FloatingBar() {
  const { isOpen, open } = useMenuState();
  const { nameRef, menuRef, listRef, iconRef, pixelsRef } = useMorph(isOpen);
  const {
    canvasRef: logoCanvasRef,
    moveLight: moveLogoLight,
    turnOff: turnOffLogoLight,
  } = usePixelLight(lightOptions);
  const {
    canvasRef: menuCanvasRef,
    moveLight: moveMenuLight,
    turnOff: turnOffMenuLight,
  } = usePixelLight(lightOptions);
  const openedAt = useRef(0);
  const shouldFocusLinks = useRef(false);

  function openMenu(byKeyboard = false) {
    openedAt.current = performance.now();
    shouldFocusLinks.current = byKeyboard;
    open();
  }

  // The button is gone once the menu is open, so keyboards go on to the links.
  useEffect(() => {
    if (!isOpen || !shouldFocusLinks.current) return;
    shouldFocusLinks.current = false;
    listRef.current?.querySelector("a")?.focus({ preventScroll: true });
  }, [isOpen, listRef]);

  return (
    <div className="hidden justify-center gap-4 md:flex *:pointer-events-auto">
      <div className="relative">
        <PixelShadow />
        <Link
          to="/"
          aria-label={`${site.name} ${navigation.home.label}`}
          onPointerEnter={moveLogoLight}
          onPointerMove={moveLogoLight}
          onPointerLeave={turnOffLogoLight}
          className="pixel-corners relative flex h-16 items-center bg-white focus-visible:outline-none focus-visible:*:last:underline"
        >
          <PixelLightCanvas ref={logoCanvasRef} />
          <img
            src="/logo.svg"
            alt=""
            width="36"
            height="36"
            className="relative mx-3.5 size-9 shrink-0"
          />
          {/* Cuts the name off at the logo, so it seems to go behind it. */}
          <span className="relative overflow-clip">
            <span
              ref={nameRef}
              className="block w-max pr-7 pl-1 font-title text-2xl"
            >
              {site.name}
            </span>
          </span>
        </Link>
      </div>
      <nav aria-label={navigation.label} data-menu className="relative">
        <PixelShadow />
        <div
          ref={menuRef}
          onPointerEnter={moveMenuLight}
          onPointerMove={moveMenuLight}
          onPointerLeave={turnOffMenuLight}
          className="pixel-corners relative h-16 overflow-clip bg-white"
        >
          <PixelLightCanvas ref={menuCanvasRef} />
          <div className="relative h-full w-max">
            <ul
              ref={listRef}
              id="menu-links"
              inert={!isOpen}
              onClickCapture={(event) => {
                const age = performance.now() - openedAt.current;
                // Keyboards report 0 clicks.
                if (event.detail > 0 && age < CLICK_DELAY_MS) {
                  event.preventDefault();
                }
              }}
              className="flex h-full px-4"
            >
              {links.map(({ to, label }) => (
                <li key={to}>
                  <MenuLink
                    to={to}
                    className="h-full px-4 text-xl -outline-offset-8 lg:px-5"
                  >
                    {label}
                  </MenuLink>
                </li>
              ))}
            </ul>
            <span
              ref={pixelsRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#f05a28]"
              style={{ clipPath: HIDDEN }}
            />
          </div>
          <button
            type="button"
            aria-label={navigation.openMenu}
            aria-expanded={isOpen}
            aria-controls="menu-links"
            inert={isOpen}
            // Only real movement counts. When the button appears below a
            // pointer that stands still, the menu should stay closed.
            onPointerMove={(event: PointerEvent) => {
              const hasMoved = event.movementX !== 0 || event.movementY !== 0;
              if (event.pointerType === "mouse" && hasMoved) openMenu();
            }}
            onClick={(event) => openMenu(event.detail === 0)}
            className="absolute top-0 left-0 size-16 cursor-pointer text-brand -outline-offset-8"
          >
            <span
              ref={iconRef}
              className="absolute inset-y-0 left-0 flex w-16 items-center justify-center"
              style={{ clipPath: HIDDEN }}
            >
              <MenuIcon />
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}

/** Changes both cards between open and closed, in pixels. */
function useMorph(isOpen: boolean) {
  const nameRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const pixelsRef = useRef<HTMLSpanElement>(null);
  /** 0 is closed, 1 is open. */
  const progress = useRef(1);

  useEffect(() => {
    const name = nameRef.current;
    const menu = menuRef.current;
    const list = listRef.current;
    const icon = iconRef.current;
    const pixels = pixelsRef.current;
    if (!name?.parentElement || !menu || !list || !icon || !pixels) return;
    const nameWindow = name.parentElement;

    const draw = (value: number) => {
      progress.current = value;
      const isDone = value === 1;
      const eased = value * value * (3 - 2 * value);
      const between = (from: number, to: number) =>
        Math.round((from + (to - from) * eased) / STEP) * STEP;

      // Without styles, the open cards fit their text at any size.
      const nameWidth = between(0, name.offsetWidth);
      nameWindow.style.width = isDone ? "" : `${nameWidth}px`;
      name.style.transform = isDone
        ? ""
        : `translateX(${nameWidth - name.offsetWidth}px)`;
      menu.style.width = isDone
        ? ""
        : `${between(BUTTON_SIZE, list.offsetWidth)}px`;

      const paths = pixelPaths(list.offsetWidth, BUTTON_SIZE, value, 1);
      icon.style.clipPath = value === 0 ? "none" : paths.before;
      list.style.clipPath = isDone ? "none" : paths.after;
      pixels.style.clipPath = paths.pixels;
    };

    const target = Number(isOpen);
    if (progress.current === target) return;
    if (prefersReducedMotion()) {
      draw(target);
      return;
    }
    // Starts from the current state, so turning back halfway looks smooth.
    const animation = animate(progress.current, target, {
      duration: CHANGE_SECONDS * Math.abs(target - progress.current),
      ease: "linear",
      onUpdate: draw,
    });
    return () => animation.stop();
  }, [isOpen]);

  return { nameRef, menuRef, listRef, iconRef, pixelsRef };
}
