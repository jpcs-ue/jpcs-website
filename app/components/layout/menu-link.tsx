import { NavLink } from "react-router";

type MenuLinkProps = {
  to: string;
  children: string;
  /** Sets the size and the space around the label. */
  className: string;
  onClick?: () => void;
};

/** A link in the navigation. Its underline shows on hover and its own page. */
export function MenuLink({
  to,
  children,
  className,
  onClick,
}: MenuLinkProps) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      onClick={onClick}
      className={`group flex items-center font-mono text-ink hover:text-brand aria-[current=page]:text-brand ${className}`}
    >
      <span className="relative">
        {children}
        {/* A dotted line of pixels that is drawn from the left. */}
        <span
          aria-hidden="true"
          className="pixel-shadow absolute inset-x-0 -bottom-1 h-1 text-[#f05a28] transition-[clip-path] duration-300 ease-[steps(8)] [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)] group-aria-[current=page]:[clip-path:inset(0)] motion-reduce:transition-none"
        />
      </span>
    </NavLink>
  );
}
