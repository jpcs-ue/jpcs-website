import { Link, NavLink } from "react-router";

import { navigation, site } from "~/data/content";

import {
  CalendarIcon,
  HomeIcon,
  InfoIcon,
  MailIcon,
  PeopleIcon,
} from "~/components/ui/icons";

const links = [
  { ...navigation.home, Icon: HomeIcon },
  { ...navigation.about, Icon: InfoIcon },
  { ...navigation.events, Icon: CalendarIcon },
  { ...navigation.officers, Icon: PeopleIcon },
  { ...navigation.contact, Icon: MailIcon },
];

/** Sticky bar at the top from `md` up; fixed bottom navigation on mobile. */
export function Topbar() {
  return (
    <header className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:sticky md:top-0 md:bottom-auto md:border-t-0 md:border-b md:pb-0">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between md:px-6 lg:px-8">
        <Link
          to="/"
          aria-label={`${site.name} home`}
          className="hidden h-full items-center gap-3 font-title text-2xl md:flex"
        >
          <img src="/logo.svg" alt="" width="36" height="36" />
          {site.name}
        </Link>
        <nav aria-label="Main" className="h-full w-full md:w-auto">
          <ul className="grid h-full grid-cols-5 md:flex md:gap-6 lg:gap-8">
            {links.map(({ to, label, Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `flex h-full flex-col items-center justify-center gap-1 border-t-2 text-xs font-medium -outline-offset-2 md:border-t-0 md:border-b-2 md:px-1 md:text-base ${
                      isActive
                        ? "border-accent text-brand"
                        : "border-transparent text-muted hover:text-ink"
                    }`
                  }
                >
                  <span className="md:hidden">
                    <Icon />
                  </span>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
