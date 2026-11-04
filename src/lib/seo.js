import { SITE } from "@/content/site";
import { SERVICES } from "@/content/solutions";

/** Countries we actively serve (the work is delivered remotely, so no single market). */
export const SERVED_COUNTRIES = ["US", "GB", "ZA", "IN", "AE", "CA", "AU", "SG", "DE"];

export const KEYWORDS = [
  "custom software development",
  "business process automation",
  "AI-powered solutions",
  "web app development",
  "mobile app development",
  "CRM and ERP systems",
  "workflow automation",
  "software development company",
  "bespoke software",
  "system integrations",
  "LemontaKode",
];

const abs = (path = "") => `${SITE.url}${path}`;

/** Serialise JSON-LD safely for inline <script> (escapes "<" to avoid breaking out of the tag). */
export const ldString = (data) => JSON.stringify(data).replace(/</g, "\u003c");

export const ORG_ID = abs("/#organization");
export const SITE_ID = abs("/#website");

export const organizationLd = () => ({
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: SITE.name,
  alternateName: ["LemontaKode Tech", "Lemonta Kode"],
  url: SITE.url,
  logo: { "@type": "ImageObject", url: abs("/logo-light-bg.png") },
  image: abs("/opengraph-image"),
  description: SITE.description,
  slogan: "Make work simpler. Make life easier.",
  email: SITE.email,
  ...(SITE.phone ? { telephone: SITE.phone } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.country,
  },
  location: { "@type": "Place", name: `${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.countryName}` },
  sameAs: [SITE.linkedin, SITE.github].filter(Boolean),
  areaServed: [{ "@type": "Place", name: "Worldwide" }, ...SERVED_COUNTRIES.map((c) => ({ "@type": "Country", name: c }))],
  availableLanguage: "English",
  knowsAbout: KEYWORDS,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      ...(SITE.phone ? { telephone: SITE.phone } : {}),
      url: abs("/contact"),
      availableLanguage: "English",
      areaServed: "Worldwide",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "LemontaKode services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.plain },
    })),
  },
});

export const websiteLd = () => ({
  "@type": "WebSite",
  "@id": SITE_ID,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
});

export const breadcrumbLd = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

export const webPageLd = ({ type = "WebPage", name, description, path }) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": abs(`${path}#webpage`),
  url: abs(path),
  name,
  description,
  inLanguage: "en",
  isPartOf: { "@id": SITE_ID },
  about: { "@id": ORG_ID },
});

/** Shared metadata builder so every page gets canonical, hreflang, OG and Twitter tags. */
export function pageMeta({ title, description, path, absoluteTitle = false, keywords = [] }) {
  const full = absoluteTitle ? title : `${title} · ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...keywords, ...KEYWORDS],
    alternates: {
      canonical: path,
      languages: { "x-default": path, en: path, "en-US": path, "en-GB": path, "en-ZA": path, "en-IN": path, "en-AU": path, "en-CA": path },
    },
    openGraph: { type: "website", siteName: SITE.name, title: full, description, url: path, locale: "en_US" },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
