import { type RouteConfig, index, route } from "@react-router/dev/routes";

// Unknown URLs render the 404 page through the ErrorBoundary in root.tsx.
export default [
  index("routes/home/route.tsx"),
  route("about", "routes/about/route.tsx"),
  route("events", "routes/events/route.tsx"),
  route("officers", "routes/officers/route.tsx"),
  route("contact", "routes/contact/route.tsx"),
] satisfies RouteConfig;
