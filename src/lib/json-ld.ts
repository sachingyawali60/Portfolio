import { personal, siteConfig } from "@/data/personal";

export function createPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.title,
    description: personal.intro,
    image: `${siteConfig.url}/images/sachin-gyawali.webp`,
    url: siteConfig.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    },
    sameAs: [personal.linkedin],
  };
}

export function createWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/og.png`,
    publisher: {
      "@type": "Person",
      name: personal.name,
      url: siteConfig.url,
    },
  };
}
