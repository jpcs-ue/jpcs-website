import type { MetaDescriptor } from "react-router";

import { navigation, site } from "~/data/content";

type PageText = { title: string; description: string };

type MetaArgs = {
  location: { pathname: string };
  matches: readonly ({ id: string; loaderData?: unknown } | undefined)[];
};

/** Facts about the page for search engines. See schema.org. */
type StructuredData = (url: string) => Record<string, unknown>;

/** What search engines and link previews show for a page. */
export function pageMeta(
  { title, description }: PageText,
  { location, matches }: MetaArgs,
  structuredData: StructuredData[] = [],
): MetaDescriptor[] {
  const root = matches.find((match) => match?.id === "root");
  const { url } = (root?.loaderData ?? {}) as { url?: string };
  const tags: MetaDescriptor[] = [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: `${site.name} ${site.campus}` },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (!url) return tags;

  // One address for each page, with or without a slash at the end.
  const pageUrl = url + (location.pathname.replace(/\/+$/, "") || "/");
  return [
    ...tags,
    { tagName: "link", rel: "canonical", href: pageUrl },
    { property: "og:url", content: pageUrl },
    { property: "og:image", content: `${url}/og-image.png` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: site.fullName },
    ...structuredData.map((create) => ({
      "script:ld+json": { "@context": "https://schema.org", ...create(url) },
    })),
  ];
}

/** The chapter itself, with its address and social channels. */
export const organizationData: StructuredData = (url) => {
  const [, street] = site.address;
  return {
    "@type": "Organization",
    "@id": `${url}/#organization`,
    name: `${site.fullName} ${site.campus}`,
    alternateName: [`${site.name} UE Manila`, "JPCS-UE", site.name],
    description: site.description,
    url: `${url}/`,
    logo: `${url}/icon-512.png`,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      addressLocality: "Manila",
      addressCountry: "PH",
    },
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "University of the East",
    },
    sameAs: site.socials.map((social) => social.url),
  };
};

/** The name that search engines show above the results. */
export const websiteData: StructuredData = (url) => ({
  "@type": "WebSite",
  name: `${site.name} UE Manila`,
  alternateName: site.fullName,
  url: `${url}/`,
  publisher: { "@id": `${url}/#organization` },
});

/** A free tool, and its place on the site. */
export function toolData(
  path: string,
  { title, description }: PageText,
): StructuredData[] {
  return [
    (url) => ({
      "@type": "WebApplication",
      name: title,
      description,
      url: url + path,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "PHP" },
      publisher: { "@type": "Organization", name: site.fullName, url: `${url}/` },
    }),
    (url) => ({
      "@type": "BreadcrumbList",
      itemListElement: [
        { ...navigation.home, to: "/" },
        navigation.tools,
        { to: path, label: title },
      ].map(({ to, label }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: label,
        item: url + to,
      })),
    }),
  ];
}
