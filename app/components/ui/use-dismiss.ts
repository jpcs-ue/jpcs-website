import { type RefObject, useEffect, useEffectEvent } from "react";

/**
 * Calls `close` when the visitor presses Escape, or touches or focuses
 * anything outside of the element. Only while `isOpen`.
 */
export function useDismiss(
  ref: RefObject<HTMLElement | null>,
  isOpen: boolean,
  close: () => void,
) {
  const dismiss = useEffectEvent(close);

  useEffect(() => {
    if (!isOpen) return;

    const closeFromOutside = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) dismiss();
    };
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      dismiss();
      // What was focused may be hidden now, so go back to the button.
      if (ref.current?.contains(document.activeElement)) {
        ref.current.querySelector("button")?.focus();
      }
    };

    document.addEventListener("pointerdown", closeFromOutside);
    document.addEventListener("focusin", closeFromOutside);
    document.addEventListener("keydown", closeWithEscape);
    return () => {
      document.removeEventListener("pointerdown", closeFromOutside);
      document.removeEventListener("focusin", closeFromOutside);
      document.removeEventListener("keydown", closeWithEscape);
    };
  }, [ref, isOpen]);
}
