import type { Route } from "./+types/robots";
import { siteUrl } from "./site-url";

/** Lets search engines visit everything, and shows them the sitemap. */
export function loader({ request }: Route.LoaderArgs) {
  const text = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl(request)}/sitemap.xml\n`;
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
