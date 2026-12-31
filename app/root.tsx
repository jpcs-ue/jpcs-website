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
import { ErrorPage } from "./components/error-page";
import { Footer } from "./components/footer";
import { NotFoundPage } from "./components/not-found-page";
import { SplashProvider } from "./components/splash";
import { Topbar } from "./components/topbar";
import { navigation, site } from "./data/content";
import "./app.css";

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

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta
          name="theme-color"
          content="#ffffff"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#18181b"
          media="(prefers-color-scheme: dark)"
        />
        {site.url && (
          <>
            <meta property="og:image" content={`${site.url}/og-image.png`} />
            <meta name="twitter:card" content="summary_large_image" />
          </>
        )}
        <Meta />
        <Links />
        {/* Scripts end the intro and reveal content, so skip both without them. */}
        <noscript>
          <style>{`[data-animated] { opacity: 1 !important; transform: none !important; } .splash { display: none; }`}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col pb-(--nav-bar) md:pb-0">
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
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {/* "user" stops movement for visitors who prefer reduced motion. */}
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
          </main>
          <Footer />
        </SplashProvider>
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
