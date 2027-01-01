import type { ComponentProps } from "react";

import "../css/pixel-corners.css";
import { MenuIcon } from "~/components/layout/menu-icon";

const variants = {
  primary: "bg-brand text-on-brand hover:bg-brand-hover",
  secondary: "bg-[#18181b] text-white hover:bg-[#3f3f46]",
  quiet: "bg-[#e4e4e7] text-[#18181b] hover:bg-[#fdd08f]",
};

/** The look of a button, for labels that act as one. */
export function toolButtonStyles(variant: keyof typeof variants = "primary") {
  // The outline is inside, because the corners cut off anything around it.
  return `pixel-corners-small inline-flex min-h-12 cursor-pointer items-center justify-center px-5 font-mono text-lg outline-current transition-colors focus-visible:outline-2 focus-visible:-outline-offset-6 has-focus-visible:outline-2 has-focus-visible:-outline-offset-6 ${variants[variant]}`;
}

type ToolButtonProps = Omit<ComponentProps<"button">, "className"> & {
  variant?: keyof typeof variants;
};

/** A button that changes something in a tool. */
export function ToolButton({ variant, ...props }: ToolButtonProps) {
  return (
    <button type="button" className={toolButtonStyles(variant)} {...props} />
  );
}

/** A cross that removes something. The label says what. */
export function RemoveButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid size-12 shrink-0 cursor-pointer place-items-center text-[#52525b] transition-colors hover:text-brand [&>svg]:w-4.5"
    >
      <MenuIcon icon="close" />
    </button>
  );
}
