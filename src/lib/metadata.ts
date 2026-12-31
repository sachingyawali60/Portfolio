import type { Metadata } from "next";
import { siteConfig } from "@/data/personal";

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `${siteConfig.url}${path}` },
    openGraph: {
      type: "website",
      url: `${siteConfig.url}${path}`,
      title,
      description,
      images: [`${siteConfig.url}/images/og.png`],
    },
  };
}
