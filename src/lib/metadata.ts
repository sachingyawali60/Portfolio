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
  };
}
