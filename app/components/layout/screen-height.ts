/**
 * A script for the <head> that fixes `--svh` in app.css to a number of pixels
 * on touch screens. It only measures again when the width changes, such as on
 * rotation, and not when the browser's toolbar hides or comes back.
 */
export const keepScreenHeight = `(() => {
  if (!matchMedia("(hover: none) and (pointer: coarse)").matches) return;
  const root = document.documentElement;
  let width = 0;
  const measure = () => {
    if (innerWidth === width) return;
    width = innerWidth;
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;visibility:hidden;height:100svh";
    root.append(probe);
    const height = probe.offsetHeight;
    probe.remove();
    if (height > 0) root.style.setProperty("--svh", height / 100 + "px");
  };
  measure();
  addEventListener("resize", measure);
})();`;
