import Lenis from "lenis";
import { useLayoutEffect } from "react";
import { useLocation } from "react-router";

import "lenis/dist/lenis.css";

/** Smooths mouse wheel scrolling on every page. */
export function SmoothScroll() {
  const { key } = useLocation();

  // Starts over on each navigation, so leftover movement can't scroll the next
  // page. A layout effect cleans up before React Router resets the position.
  useLayoutEffect(() => {
    const lenis = new Lenis({ autoRaf: true, respectReducedMotion: true });

    return () => lenis.destroy();
  }, [key]);

  return null;
}
