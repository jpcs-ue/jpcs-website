import { site } from "~/data/content";

/**
 * The address of the site, without a trailing slash. Uses the address of the
 * request until `site.url` is set.
 */
export function siteUrl(request: Request) {
  if (site.url) return site.url.replace(/\/$/, "");
  const url = new URL(request.url);
  // Hosts usually handle HTTPS before the request gets here.
  const forwarded = request.headers.get("x-forwarded-proto")?.split(",")[0];
  const protocol = forwarded?.trim() === "https" ? "https:" : url.protocol;
  return `${protocol}//${url.host}`;
}
