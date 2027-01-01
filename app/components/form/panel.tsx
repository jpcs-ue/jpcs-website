import type { ReactNode } from "react";

import "../css/pixel-corners.css";
import { PixelShadow } from "~/components/pixel/pixel-shadow";

/** A white card with stepped corners for the fields of a tool. */
export function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <PixelShadow />
      <div className="pixel-corners relative bg-white p-5 text-[#18181b] sm:p-7 lg:p-8">
        {children}
      </div>
    </div>
  );
}
