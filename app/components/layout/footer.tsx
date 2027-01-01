import { NavLink, useLocation } from "react-router";

import { Bracket } from "~/components/pixel/bracket";
import { DitherWave } from "~/components/pixel/dither-wave";
import { PixelButton } from "~/components/pixel/pixel-button";
import { PixelIcon } from "~/components/pixel/pixel-icon";
import { PixelShadow } from "~/components/pixel/pixel-shadow";
import { socialLines } from "~/components/pixel/social-lines";
import { WaveDivider } from "~/components/pixel/wave-divider";
import { HighlightText } from "~/components/ui/highlight-text";
import { footer, navigation, site } from "~/data/content";

import "../css/pixel-corners.css";

const links = [
  navigation.about,
  navigation.tools,
  navigation.contact,
];

export function Footer() {
  const { pathname } = useLocation();
  // The community section links to the contact page, so it is not shown there.
  const isContactPage = pathname.replace(/\/$/, "") === navigation.contact.to;

  return (
    <footer>
      <WaveDivider shape="rise" color={isContactPage ? "red" : "maroon"} />
      <div
        className={`relative px-[clamp(0.75rem,5vw,5rem)] pb-[clamp(1.5rem,4vw,3.5rem)] before:absolute before:inset-0 before:-z-25 ${
          isContactPage ? "pt-10 before:bg-brand" : "before:bg-[#2a0b09]"
        }`}
      >
        {!isContactPage && (
          <>
            {/* Continues behind the card, where it turns solid. */}
            <DitherWave shape="valley" />
            <Community />
          </>
        )}
        <Card />
      </div>
    </footer>
  );
}

/** Invites visitors to join, in front of the same moving art as the hero. */
function Community() {
  const { title, description, link } = footer.community;

  return (
    <section
      aria-labelledby="community-heading"
      className="relative flex min-h-[calc(75*var(--svh))] items-center justify-center py-20 text-center text-white"
    >
      <div data-keep-clear data-fade-pointer className="max-w-4xl">
        <h2
          id="community-heading"
          className="text-[clamp(2.25rem,min(8vw,calc(13*var(--svh))),6rem)] leading-[1.05] text-balance"
        >
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-balance text-[#e4d5d2] md:text-xl">
          {description}
        </p>
        <div className="mt-8">
          <PixelButton to={link.to} variant="accent" hasArrow>
            {link.label}
          </PixelButton>
        </div>
      </div>
    </section>
  );
}

/** A white card that floats over the art. */
function Card() {
  return (
    <div className="relative mx-auto max-w-[100rem]">
      <PixelShadow />
      <div className="pixel-corners relative bg-white p-6 sm:p-10 lg:p-16">
        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto] lg:gap-x-20">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-4">
              <img
                src="/logo.svg"
                alt=""
                width="64"
                height="64"
                className="size-14 shrink-0 md:size-16"
              />
              <div className="font-title">
                <p className="w-fit bg-linear-to-b from-[#faae40] from-15% to-[#f05a28] to-85% bg-clip-text text-xl text-balance text-transparent md:text-2xl">
                  {site.fullName}
                </p>
                <p className="mt-1 text-lg text-brand">{site.campusFull}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-muted">{site.description}</p>
            <Socials />
          </div>
          <nav aria-labelledby="footer-links-heading">
            <h2
              id="footer-links-heading"
              className="text-4xl leading-none text-brand md:text-5xl"
            >
              {footer.linksTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 sm:gap-x-12">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <FooterLink to={to}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>
          <Contact />
        </div>
        <div className="mt-12 flex flex-col gap-8 md:mt-16 md:flex-row md:items-end md:justify-between">
          {/* Phones have the menu button in this corner. */}
          <p className="pr-14 text-muted md:pr-0">
            <small className="text-sm">&copy; {currentYear()} {site.fullName}</small>
          </p>
          <Wordmark />
        </div>
      </div>
    </div>
  );
}

function Socials() {
  return (
    <ul aria-label={footer.socialsLabel} className="mt-6 flex gap-4">
      {site.socials.map(({ icon, name, url }) => (
        <li key={url} className="relative">
          <PixelShadow />
          <a
            href={url}
            aria-label={name}
            className="pixel-corners relative grid size-14 place-items-center bg-brand text-white -outline-offset-8 outline-white transition-[translate] duration-150 ease-[steps(2)] hover:-translate-1 hover:bg-[#f05a28] focus-visible:bg-[#f05a28] active:translate-1 motion-reduce:transition-none"
          >
            <PixelIcon lines={socialLines[icon]} pixelSize={2} />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Contact() {
  return (
    <section aria-labelledby="footer-contact-heading">
      <h2
        id="footer-contact-heading"
        className="text-4xl leading-none text-brand md:text-5xl"
      >
        {footer.contactTitle}
      </h2>
      <address className="mt-4 text-muted not-italic">
        <a
          href={site.mapUrl}
          className="group flex min-h-12 w-fit items-center py-2"
        >
          <HighlightText lines={site.address} />
        </a>
        <a
          href={`mailto:${site.email}`}
          className="group flex min-h-12 w-fit items-center wrap-anywhere"
        >
          <HighlightText lines={[site.email]} />
        </a>
      </address>
    </section>
  );
}

/** On hover, focus or its own page, a ">" pushes the label aside. */
function FooterLink({ to, children }: { to: string; children: string }) {
  return (
    <NavLink
      to={to}
      className="group flex min-h-12 items-center font-mono text-xl text-muted hover:text-brand focus-visible:text-brand active:text-brand aria-[current=page]:text-brand md:text-2xl"
    >
      <span className="relative transition-[translate] duration-200 ease-[steps(5)] group-hover:translate-x-5 group-focus-visible:translate-x-5 group-active:translate-x-5 group-aria-[current=page]:translate-x-5 motion-reduce:transition-none">
        <Bracket
          isClosing
          className="absolute top-1/2 -left-5 h-3.5 -translate-y-1/2 text-[#f05a28] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-aria-[current=page]:opacity-100"
        />
        {children}
        {/* A dotted line of pixels that is drawn from the left. */}
        <span
          aria-hidden="true"
          className="pixel-shadow absolute inset-x-0 -bottom-1 h-1 text-[#f05a28] transition-[clip-path] duration-300 ease-[steps(8)] [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)] group-active:[clip-path:inset(0)] motion-reduce:transition-none"
        />
      </span>
    </NavLink>
  );
}

/** In Philippine time, so the server and the browser always agree. */
function currentYear() {
  return new Date().toLocaleDateString("en", {
    timeZone: "Asia/Manila",
    year: "numeric",
  });
}

/**
 * The short name in code brackets, against the corner of the card. Phones
 * have no room for it.
 */
function Wordmark() {
  return (
    <p
      aria-hidden="true"
      // As high as the letters, without the space that a line has around them.
      // The negative margins undo the padding of the card.
      // The mask fades the brackets and letters together.
      className="hidden h-[0.72em] shrink-0 items-center gap-[0.15em] self-end font-title text-[min(14vw,13rem)] leading-none whitespace-nowrap text-[#8a070a] [mask-image:linear-gradient(rgb(0_0_0/0.55),rgb(0_0_0/0.85))] md:-mr-10 md:-mb-10 md:flex lg:-mr-16 lg:-mb-16"
    >
      <Bracket className="h-full" />
      <span>{site.name}/</span>
      <Bracket isClosing className="h-full" />
    </p>
  );
}
