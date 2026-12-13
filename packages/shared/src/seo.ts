/*
 * What search engines and link previews are told about the four sites. The addresses are the church's own domains
 * on purpose, so a copy hosted elsewhere still points search engines at the real site.
 */
import type { Metadata, MetadataRoute } from "next";
import type { SiteKey } from "./sites";

export const SEO_URLS: Record<SiteKey, string> = {
  main: "https://www.rccgros.org",
  youth: "https://youth.rccgros.org",
  training: "https://training.rccgros.org",
  media: "https://media.rccgros.org",
};

const SITE_NAME = "RCCG Rose of Sharon";

/** Spread into a site's root layout metadata; pages then get their own canonical address and preview. */
export function seoDefaults(site: SiteKey): Metadata {
  return {
    metadataBase: new URL(SEO_URLS[site]),
    alternates: { canonical: "./" },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_NG", url: "./", images: [{ url: "/seo.jpg", alt: SITE_NAME }] },
    twitter: { card: "summary_large_image", images: [{ url: "/seo.jpg", alt: SITE_NAME }] },
  };
}

export function robotsFor(site: SiteKey): MetadataRoute.Robots {
  return {
    // /ros-api/ forwards to the management backend and has nothing a search engine should read
    rules: { userAgent: "*", allow: "/", disallow: "/ros-api/" },
    sitemap: `${SEO_URLS[site]}/sitemap.xml`,
  };
}

export function sitemapFor(site: SiteKey, paths: string[]): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${SEO_URLS[site]}${path === "/" ? "" : path}` }));
}

/** schema.org description of the church, read by search engines for the name, address and official accounts. */
export const CHURCH_DATA = {
  "@context": "https://schema.org",
  "@type": "Church",
  "@id": `${SEO_URLS.main}/#church`,
  name: SITE_NAME,
  alternateName: ["Rose of Sharon", "RCCG ROS"],
  url: SEO_URLS.main,
  logo: `${SEO_URLS.main}/ros-logo.png`,
  image: `${SEO_URLS.main}/seo.jpg`,
  email: "info@rccgros.org",
  address: {
    "@type": "PostalAddress",
    streetAddress: "65 Adekunle Fajuyi Way, GRA Ikeja",
    addressLocality: "Ikeja",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  parentOrganization: { "@type": "Organization", name: "The Redeemed Christian Church of God" },
  sameAs: ["https://www.youtube.com/@rccgrostv", "https://www.instagram.com/rccgros"],
};
