import type { ReactNode } from "react";

import { PixelShadow } from "~/components/pixel/pixel-shadow";

type EmbedCardProps = {
  /** Shows until the embed has loaded, or when the browser blocks it. */
  fallback: string;
  children: ReactNode;
};

/** A white frame for content from another website. */
export function EmbedCard({ fallback, children }: EmbedCardProps) {
  return (
    <div className="relative">
      <PixelShadow />
      <div className="pixel-corners relative bg-white p-4 sm:p-6">
        <p className="absolute inset-x-8 top-24 text-center text-muted">
          {fallback}
        </p>
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}
