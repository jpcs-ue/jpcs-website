import { PixelIcon } from "~/components/pixel/pixel-icon";

/** Each # is one pixel. */
const icons = {
  open: [
    "#######.##",
    "..........",
    "..........",
    "##########",
    "..........",
    "..........",
    "####.#####",
  ],
  close: [
    "##.....##",
    "###...###",
    ".###.###.",
    "..#####..",
    "...###...",
    "..#####..",
    ".###.###.",
    "###...###",
    "##.....##",
  ],
};

/** Three lines to open the menu, or a cross to close it. */
export function MenuIcon({ icon = "open" }: { icon?: keyof typeof icons }) {
  return <PixelIcon lines={icons[icon]} pixelSize={3} />;
}
