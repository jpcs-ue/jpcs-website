import Lenis from "lenis";
import { useLayoutEffect } from "react";

import "lenis/dist/lenis.css";

/** Smooths mouse wheel scrolling while the page that renders it is open. */
export function SmoothScroll() {
  // A layout effect cleans up before React Router resets the scroll position.
  // With useEffect, a last frame could scroll the next page.
  useLayoutEffect(() => {
    const lenis = new Lenis({ autoRaf: true, respectReducedMotion: true });

    return () => lenis.destroy();
  }, []);

  return null;
}
