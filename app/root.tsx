import { MotionConfig } from "motion/react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import { ErrorPage } from "./components/status/error-page";
import { Footer } from "./components/layout/footer";
import { NotFoundPage } from "./components/status/not-found-page";
import { keepScreenHeight } from "./components/layout/screen-height";
import { SmoothScroll } from "./components/layout/smooth-scroll";
import { SplashProvider } from "./components/layout/splash";
import { Topbar } from "./components/layout/topbar";
import { navigation } from "./data/content";
import { siteUrl } from "./seo/site-url";
import "./css/app.css";

const googleFonts =
  "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Pixelify+Sans:wght@400..700&family=Tektur:wght@400..900&display=swap";

export const links: Route.LinksFunction = () => [
  {
    rel: "preload",
    href: "/Cutcircuit-Regular.otf",
    as: "font",
    type: "font/otf",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: "/Bitkada-Regular.otf",
    as: "font",
    type: "font/otf",
    crossOrigin: "anonymous",
  },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
  { rel: "icon", href: "/logo.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
];

/** For the addresses in page-meta.ts, which have to be complete. */
export function loader({ request }: Route.LoaderArgs) {
  return { url: siteUrl(request) };
}

/** The address stays the same, so moving between pages doesn't ask again. */
export function shouldRevalidate() {
  return false;
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    // The script below adds a style before React starts.
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="theme-color" content="#ffffff" />
        <Meta />
        <Links />
        {/* Runs before the first paint, so nothing moves afterwards. */}
        <script dangerouslySetInnerHTML={{ __html: keepScreenHeight }} />
        {/* Scripts end the intro and reveal content, so skip both without them. */}
        <noscript>
          <style>{`[data-animated] { opacity: 1 !important; transform: none !important; } .splash { display: none; }`}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <SplashProvider>
          {/* Loaded here, not in the head, so it can't hold up the intro. */}
          <link rel="stylesheet" href={googleFonts} />
          <a
            href="#main"
            className="sr-only z-20 rounded-md bg-brand px-4 py-2 text-on-brand focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
          >
            {navigation.skipLink}
          </a>
          <Topbar />
          {/* The padding leaves room for the wave that rises from the footer. */}
          <main id="main" tabIndex={-1} className="flex-1 pb-(--wave-height) outline-none">
            {/* "user" stops movement for visitors who prefer reduced motion. */}
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
          </main>
          <Footer />
        </SplashProvider>
        <SmoothScroll />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error)) {
    return error.status === 404 ? (
      <NotFoundPage />
    ) : (
      <ErrorPage status={error.status} />
    );
  }

  const stack =
    import.meta.env.DEV && error instanceof Error ? error.stack : undefined;

  return <ErrorPage stack={stack} />;
}
