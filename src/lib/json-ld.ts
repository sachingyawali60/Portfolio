import { personal, siteConfig } from "@/data/personal";
import type { Article } from "@/data/types";

export function createPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.title,
    description: personal.intro,
    image: `${siteConfig.url}/images/og.png`,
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

export function createWebPageSchema(
  title: string,
  description: string,
  path: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: `${siteConfig.url}${path}`,
    image: `${siteConfig.url}/images/og.png`,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function createProfilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `About ${personal.name}`,
    url: `${siteConfig.url}/about`,
    image: `${siteConfig.url}/images/og.png`,
    mainEntity: {
      "@type": "Person",
      name: personal.name,
      jobTitle: personal.title,
      url: siteConfig.url,
      sameAs: [personal.linkedin],
    },
  };
}

export function createBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function createBlogPostingSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: `${siteConfig.url}/images/og.png`,
    datePublished: article.date,
    dateModified: article.updated,
    author: {
      "@type": "Person",
      name: article.author,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Person",
      name: personal.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${article.slug}`,
  };
}
