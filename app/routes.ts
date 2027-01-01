import { type RouteConfig, index, route } from "@react-router/dev/routes";

// Unknown URLs render the 404 page through the ErrorBoundary in root.tsx.
export default [
  index("routes/home/route.tsx"),
  route("about", "routes/about/route.tsx"),
  route("tools", "routes/tools/route.tsx"),
  // Same addresses as on the previous website, so old links keep working.
  route("tools/gwa", "routes/tools/gwa/route.tsx"),
  route("tools/target", "routes/tools/target/route.tsx"),
  route("tools/final", "routes/tools/final/route.tsx"),
  route("contact", "routes/contact/route.tsx"),
  route("robots.txt", "seo/robots.ts"),
  route("sitemap.xml", "seo/sitemap.ts"),
] satisfies RouteConfig;
