import type { Metadata } from "next";
import { Suspense } from "react";
import { DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top";
import { siteConfig } from "@/data/personal";
import {
  createPersonSchema,
  createWebSiteSchema,
} from "@/lib/json-ld";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const ogImageUrl = `${siteConfig.url}/images/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Sachin Gyawali | SEO & Growth Marketing Specialist", template: "%s | Sachin Gyawali" },
  description: "Sachin Gyawali is an SEO and growth marketing specialist in Nepal with experience in technical SEO, content strategy, analytics, Google Ads, and Meta Ads.",
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: "Sachin Gyawali | SEO & Growth Marketing Specialist",
    description: "SEO, content, analytics, Google Ads, and Meta Ads expertise.",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Sachin Gyawali, SEO and Growth Marketing Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sachin Gyawali",
    description: "SEO & Growth Marketing Specialist",
    images: [ogImageUrl],
  },
  verification: gscVerification
    ? { google: gscVerification }
    : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personSchema = createPersonSchema();
  const websiteSchema = createWebSiteSchema();

  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={dmSans.variable}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.setAttribute("data-theme",d?"dark":"light")}catch(e){var d=window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",d?"dark":"light")}})()`,
          }}
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}')`}
            </Script>
          </>
        )}
        <Suspense fallback={<header className="site-header" />}><Header /></Suspense>
        {children}
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
