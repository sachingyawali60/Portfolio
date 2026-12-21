import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles } from "@/data/blog";
import { siteConfig } from "@/data/personal";
import { ScrollProgress } from "@/components/scroll-progress";
import { MotionProvider } from "@/components/motion-provider";

export function generateStaticParams() {
  return [
    { slug: "technical-seo-audit-practical-guide" },
    { slug: "keyword-research-search-intent" },
    { slug: "measure-seo-performance" },
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug && item.published);
  if (!article) return { title: "Article unavailable", robots: { index: false, follow: false } };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `${siteConfig.url}/blog/${article.slug}` },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug && item.published);
  if (!article) notFound();
  return (
    <MotionProvider>
      <main>
      <article>
        <ScrollProgress />
        <header className="page-hero"><div className="container page-intro"><span className="eyebrow">Article</span><h1>{article.title}</h1><p>{article.excerpt}</p></div></header>
        <section className="section"><div className="container prose"><p>This article structure is ready for publication. Add verified article content in the centralized article data and render components before publishing.</p></div></section>
      </article>
      </main>
    </MotionProvider>
  );
}
