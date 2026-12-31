import { Link } from "react-router";

import { navigation, site } from "~/data/content";

const links = [
  navigation.about,
  navigation.events,
  navigation.officers,
  navigation.contact,
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-raised">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[2fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-title text-lg">{site.fullName}</p>
          <p className="mt-2 max-w-sm text-muted">{site.description}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-block py-1.5 text-muted hover:text-ink hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="not-italic text-muted">
          <a
            href={`mailto:${site.email}`}
            className="inline-block py-1.5 text-brand hover:underline"
          >
            {site.email}
          </a>
          <p className="py-1.5">{site.location}</p>
        </address>
        <p className="text-sm text-muted md:col-span-3">
          <small className="text-sm">&copy; {site.fullName}</small>
        </p>
      </div>
    </footer>
  );
}
