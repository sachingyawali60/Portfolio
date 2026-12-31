import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { articles } from "@/data/blog";
import { siteConfig } from "@/data/personal";
import { ScrollProgress } from "@/components/scroll-progress";
import { MotionProvider } from "@/components/motion-provider";
import {
  createBlogPostingSchema,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "@/lib/json-ld";

const ogImage = `${siteConfig.url}/images/og.png`;

export function generateStaticParams() {
  return articles
    .filter((article) => article.published)
    .map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug && item.published);
  if (!article) {
    return {
      title: "Article unavailable",
      robots: { index: false, follow: false },
      openGraph: {
        type: "website",
        url: `${siteConfig.url}/blog/${slug}`,
        title: "Article unavailable",
      },
    };
  }
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `${siteConfig.url}/blog/${article.slug}` },
    openGraph: {
      type: "article",
      url: `${siteConfig.url}/blog/${article.slug}`,
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      modifiedTime: article.updated,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [ogImage],
    },
  };
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);

  return parts.map((part, index) => {
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={index}>{bold[1]}</strong>;

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = link[2];
      const internal = href.startsWith(siteConfig.url)
        ? href.slice(siteConfig.url.length) || "/"
        : href;
      return href.startsWith("/") || href.startsWith(siteConfig.url) ? (
        <Link key={index} href={internal}>
          {link[1]}
        </Link>
      ) : (
        <a key={index} href={href}>
          {link[1]}
        </a>
      );
    }

    return part;
  });
}

function ArticleBody({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: ReactNode[] = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line) continue;

    if (line.startsWith("## ")) {
      const heading = line.slice(3);
      elements.push(
        <h2 id={slugify(heading)} key={`heading-${index}`}>
          {heading}
        </h2>,
      );
      continue;
    }

    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith("- ")) {
        items.push(lines[index].trim().slice(2));
        index += 1;
      }
      index -= 1;
      elements.push(
        <ul key={`list-${index}`}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+\.\s/, ""));
        index += 1;
      }
      index -= 1;
      elements.push(
        <ol key={`ordered-${index}`}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    elements.push(<p key={`paragraph-${index}`}>{renderInline(line)}</p>);
  }

  return <div className="article-body">{elements}</div>;
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug && item.published);
  if (!article) notFound();
  const related = articles.find(
    (item) => item.slug === article.relatedArticle && item.published,
  );
  const headings = article.content
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => line.slice(3));
  const pageSchema = createWebPageSchema(
    article.title,
    article.excerpt,
    `/blog/${article.slug}`,
  );
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "" },
    { name: "Blog", path: "/blog" },
    { name: article.title, path: `/blog/${article.slug}` },
  ]);
  const articleSchema = createBlogPostingSchema(article);

  return (
    <MotionProvider>
      <main>
      <article>
        <ScrollProgress />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <header className="page-hero">
          <div className="container page-intro">
            <nav aria-label="Breadcrumb" className="breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog">Blog</Link>
              <span aria-hidden="true">/</span>
              <span>{article.title}</span>
            </nav>
            <span className="eyebrow">{article.category}</span>
            <h1>{article.title}</h1>
            <p>{article.excerpt}</p>
            <div className="article-meta">
              <span>By {article.author}</span>
              <time dateTime={article.date}>{article.date}</time>
              <span>{article.readingTime}</span>
            </div>
          </div>
        </header>
        <section className="section">
          <div className="container article-layout">
            <aside className="table-of-contents">
              <h2>Table of contents</h2>
              <ol>
                {headings.map((heading) => (
                  <li key={heading}>
                    <a href={`#${slugify(heading)}`}>{heading}</a>
                  </li>
                ))}
              </ol>
            </aside>
            <ArticleBody content={article.content} />
          </div>
        </section>
        {related && (
          <section className="section section-tinted">
            <div className="container">
              <span className="eyebrow">Related article</span>
              <h2>{related.title}</h2>
              <p>{related.excerpt}</p>
              <Link className="button button-secondary" href={`/blog/${related.slug}`}>
                Read related article
              </Link>
            </div>
          </section>
        )}
      </article>
      </main>
    </MotionProvider>
  );
}
