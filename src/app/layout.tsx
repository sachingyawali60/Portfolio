import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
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

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const gscVerification =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
  "A2IdzmzsXXOOugbJI8JHokHr6GUAPXBS19ZUDqe5Udw";
const gtmContainerId = "GTM-P9FP6JNL";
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
  verification: { google: gscVerification },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personSchema = createPersonSchema();
  const websiteSchema = createWebSiteSchema();

  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmContainerId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmContainerId}');`}
        </Script>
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
