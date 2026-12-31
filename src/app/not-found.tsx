import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/personal";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/404/`,
    title: "Page not found",
  },
};

export default function NotFound() {
  return <main><section className="page-hero"><div className="container page-intro"><span className="eyebrow">404</span><h1>Page not found.</h1><p>The page you requested does not exist.</p><Link className="button button-primary" href="/">Return home</Link></div></section></main>;
}
