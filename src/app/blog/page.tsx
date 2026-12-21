import Link from "next/link";
import { articles } from "@/data/blog";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import {
  createBreadcrumbSchema,
  createWebPageSchema,
} from "@/lib/json-ld";

export const metadata = {
  ...createPageMetadata(
    "Blog",
    "SEO and digital marketing articles from Sachin Gyawali.",
    "/blog",
  ),
  robots: { index: true, follow: true },
};

export default function BlogPage() {
  const pageSchema = createWebPageSchema(
    "Blog",
    "SEO and digital marketing articles from Sachin Gyawali.",
    "/blog",
  );
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <main>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="page-hero">
        <div className="container page-intro">
          <span className="eyebrow">Blog</span>
          <h1>Practical notes on SEO and digital marketing.</h1>
          <p>Practical notes on technical SEO, keyword research and honest performance measurement.</p>
        </div>
      </section>
      <section className="section">
        <div className="container article-grid">
          {articles.filter((article) => article.published).map((article) => (
            <article className="article-card" key={article.slug}>
              <span className="eyebrow">{article.category}</span>
              <h2>{article.title}</h2>
              <p>{article.excerpt}</p>
              <div className="article-meta">
                <time dateTime={article.date}>{article.date}</time>
                <span>{article.readingTime}</span>
              </div>
              <Link className="text-link" href={`/blog/${article.slug}`}>
                Read article
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
