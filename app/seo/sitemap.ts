import type { Route } from "./+types/sitemap";
import { siteUrl } from "./site-url";

/** Every page that search engines should show. Add new pages here. */
const paths = [
  "/",
  "/about",
  "/tools",
  "/tools/gwa",
  "/tools/target",
  "/tools/final",
  "/contact",
];

export function loader({ request }: Route.LoaderArgs) {
  const url = siteUrl(request).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  const pages = paths.map((path) => `  <url><loc>${url}${path}</loc></url>`);
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages,
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
