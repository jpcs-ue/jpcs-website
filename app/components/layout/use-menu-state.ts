import { useCallback, useEffect, useRef, useState } from "react";

/** This close to the top of the page, the menu is always open. */
const TOP_DISTANCE = 16;
/** Scrolling this far down closes the menu, and this far up opens it. */
const CLOSE_DISTANCE = 60;
const OPEN_DISTANCE = 24;

/**
 * Whether the menu is open. It closes while the visitor scrolls down, and
 * opens at the top, on scrolling up, or when `open` is called.
 */
export function useMenuState() {
  const [isOpen, setIsOpen] = useState(true);
  const isOpenNow = useRef(true);
  /** Where the visitor last turned around, or where the menu last changed. */
  const turningPoint = useRef(0);

  const change = useCallback((next: boolean) => {
    isOpenNow.current = next;
    turningPoint.current = window.scrollY;
    setIsOpen(next);
  }, []);

  useEffect(() => {
    const followScroll = () => {
      const y = window.scrollY;
      if (isOpenNow.current) {
        turningPoint.current = Math.min(turningPoint.current, y);
        const isFarDown = y - turningPoint.current > CLOSE_DISTANCE;
        if (y > TOP_DISTANCE && isFarDown && !hasKeyboardFocus()) change(false);
      } else {
        turningPoint.current = Math.max(turningPoint.current, y);
        const isGoingUp = turningPoint.current - y > OPEN_DISTANCE;
        if (y <= TOP_DISTANCE || isGoingUp) change(true);
      }
    };

    // The browser can start halfway down the page after a reload.
    followScroll();
    window.addEventListener("scroll", followScroll, { passive: true });
    return () => window.removeEventListener("scroll", followScroll);
  }, [change]);

  return { isOpen, open: useCallback(() => change(true), [change]) };
}

/** The menu stays open for someone who is moving through it by keyboard. */
function hasKeyboardFocus() {
  return document.querySelector("[data-menu] :focus-visible") !== null;
}
