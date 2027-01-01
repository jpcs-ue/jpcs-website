import { useRef, useState } from "react";
import { useLocation } from "react-router";

import { PixelShadow } from "~/components/pixel/pixel-shadow";
import { useDismiss } from "~/components/ui/use-dismiss";
import { navigation } from "~/data/content";

import { MenuIcon } from "./menu-icon";
import { MenuLink } from "./menu-link";

const links = [
  navigation.home,
  navigation.about,
  navigation.tools,
  navigation.contact,
];

/** The navigation on phones: a button in the corner with the links above it. */
export function PhoneMenu() {
  const { key } = useLocation();
  /** The visit during which the menu was opened, so a new page closes it. */
  const [openedOn, setOpenedOn] = useState<string>();
  const isOpen = openedOn === key;
  const navRef = useRef<HTMLElement>(null);

  useDismiss(navRef, isOpen, () => setOpenedOn(undefined));

  return (
    <nav
      ref={navRef}
      aria-label={navigation.label}
      className="pointer-events-auto absolute right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] md:hidden"
    >
      <button
        type="button"
        aria-label={isOpen ? navigation.closeMenu : navigation.openMenu}
        aria-expanded={isOpen}
        aria-controls="phone-links"
        onClick={() => setOpenedOn(isOpen ? undefined : key)}
        className="relative block size-16 cursor-pointer text-brand active:translate-y-0.5"
      >
        <PixelShadow />
        <span className="pixel-corners absolute inset-0 grid place-items-center bg-white">
          <MenuIcon icon={isOpen ? "close" : "open"} />
        </span>
      </button>
      {/* Grows in steps out of the corner above the button. The negative
          insets leave room for the shadow. */}
      <div
        id="phone-links"
        inert={!isOpen}
        className={`absolute right-0 bottom-full mb-4 w-60 transition-[clip-path,visibility] duration-250 ease-[steps(10)] motion-reduce:transition-none ${
          isOpen
            ? "[clip-path:inset(0_-8px_-8px_0)]"
            : "invisible [clip-path:inset(100%_-8px_-8px_100%)]"
        }`}
      >
        <PixelShadow />
        {/* Scrolls on screens that are too low for all links. */}
        <ul
          data-lenis-prevent
          className="pixel-corners relative max-h-[calc(100*var(--svh)-7rem)] overflow-y-auto overscroll-contain bg-white px-4 py-4"
        >
          {links.map(({ to, label }) => (
            <li key={to}>
              <MenuLink
                to={to}
                // Right away, because the next page can take a moment to load.
                onClick={() => setOpenedOn(undefined)}
                className="min-h-14 px-4 text-2xl -outline-offset-4 [@media(height<30rem)]:min-h-12"
              >
                {label}
              </MenuLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
