import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <main><section className="page-hero"><div className="container page-intro"><span className="eyebrow">404</span><h1>Page not found.</h1><p>The page you requested does not exist.</p><Link className="button button-primary" href="/">Return home</Link></div></section></main>;
}
