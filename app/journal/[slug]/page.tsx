import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SONULogo } from "@/components/SONULogo";
import {
  getJournalArticle,
  getJournalReadingMinutes,
  getJournalWordCount,
  getPublishedJournalEntries,
} from "@/lib/journal";
import { SITE_URL } from "@/lib/site";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPublishedJournalEntries().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) return { title: "Journal note not found" };
  return {
    title: article.seo.title,
    description: article.seo.description,
    alternates: SITE_URL
      ? { canonical: `/journal/${article.slug}` }
      : undefined,
    openGraph: {
      title: `${article.title} | SONU Journal`,
      description: article.seo.description,
      type: "article",
      ...(SITE_URL
        ? {
            url: `${SITE_URL}/journal/${article.slug}`,
            images: ["/images/sonu-hero-poster.webp"],
          }
        : {}),
    },
  };
}

function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default async function JournalArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) notFound();
  const headings = article.body.filter((block) => block.type === "heading");
  const readingMinutes = getJournalReadingMinutes(article);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seo.description,
    articleSection: article.category,
    wordCount: getJournalWordCount(article),
    author: { "@type": "Person", name: "Abdullah", alternateName: "SONU" },
    publisher: { "@type": "Person", name: "Abdullah", alternateName: "SONU" },
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    ...(SITE_URL
      ? { mainEntityOfPage: `${SITE_URL}/journal/${article.slug}` }
      : {}),
  };

  return (
    <main className={`journal-article journal-article--${article.coverStyle}`}>
      <header className="journal-header">
        <div className="site-shell journal-header__inner">
          <Link href="/" aria-label="SONU home">
            <SONULogo />
          </Link>
          <nav aria-label="Journal navigation">
            <Link href="/journal">JOURNAL</Link>
            <Link href="/#work">WORK</Link>
            <Link href="/#contact">CONTACT</Link>
          </nav>
        </div>
      </header>
      <div className="site-shell">
        <div className="journal-article__crumb">
          <Link href="/journal">← ALL NOTES</Link>
          <span>
            {article.category.toUpperCase()} / {readingMinutes} MIN
          </span>
        </div>
        <header className="journal-article__hero">
          <div
            className={`journal-cover journal-cover--${article.coverStyle}`}
            aria-hidden="true"
          >
            <span className="journal-cover__top">SONU / FIELD NOTE</span>
            <span className="journal-cover__number">
              {String(
                getPublishedJournalEntries().findIndex(
                  (item) => item.slug === article.slug,
                ) + 1,
              ).padStart(2, "0")}
            </span>
            <span className="journal-cover__title">{article.shortTitle}</span>
            <span className="journal-cover__label">{article.coverLabel}</span>
            <i className="journal-cover__shape journal-cover__shape--one" />
            <i className="journal-cover__shape journal-cover__shape--two" />
            <span className="journal-cover__category">{article.category}</span>
          </div>
          <div className="journal-article__title">
            <span className="eyebrow">
              {article.category} / BY ABDULLAH · SONU
            </span>
            <h1>{article.title}</h1>
            <p>{article.excerpt}</p>
            <div className="journal-article__meta">
              <span>{readingMinutes} MIN READ</span>
              <span>FIELD NOTE / {article.coverStyle.toUpperCase()}</span>
            </div>
          </div>
        </header>
        <div className="journal-article__body">
          <aside className="journal-article__toc">
            <span>IN THIS NOTE</span>
            <ol>
              {headings.map((block) =>
                block.type === "heading" ? (
                  <li key={block.text}>
                    <a href={`#${headingId(block.text)}`}>{block.text}</a>
                  </li>
                ) : null,
              )}
            </ol>
            <Link href="/journal">ALL JOURNAL NOTES ↗</Link>
          </aside>
          <article className="journal-article__copy">
            {article.body.map((block, index) => {
              if (block.type === "heading") {
                const Tag = block.level === 2 ? "h2" : "h3";
                return (
                  <Tag
                    id={headingId(block.text)}
                    key={`${block.type}-${index}`}
                  >
                    {block.text}
                  </Tag>
                );
              }
              if (block.type === "paragraph")
                return (
                  <p key={`${block.type}-${index}`}>
                    {block.parts.map((part, partIndex) => {
                      if (typeof part === "string") return part;
                      if (part.external)
                        return (
                          <a
                            className="journal-inline-link"
                            href={part.href}
                            key={`${part.text}-${partIndex}`}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {part.text}
                            <span aria-hidden="true"> ↗</span>
                          </a>
                        );
                      return (
                        <Link
                          className="journal-inline-link"
                          href={part.href}
                          key={`${part.text}-${partIndex}`}
                        >
                          {part.text}
                        </Link>
                      );
                    })}
                  </p>
                );
              if (block.type === "quote")
                return (
                  <blockquote key={`${block.type}-${index}`}>
                    “{block.text}”
                    {block.attribution ? (
                      <cite>{block.attribution}</cite>
                    ) : null}
                  </blockquote>
                );
              return (
                <ul key={`${block.type}-${index}`}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            })}
            <div className="journal-article__byline">
              <span>ABDULLAH / SONU</span>
              <p>Digital experiences. Visual stories. Creative thinking.</p>
            </div>
          </article>
        </div>
        <div className="journal-article__footer">
          <div>
            <span className="eyebrow">KEEP EXPLORING</span>
            <h2>
              More notes
              <br />
              <em>from the overlap.</em>
            </h2>
          </div>
          <Link className="button button--ink" href="/journal">
            BACK TO JOURNAL <span>↗</span>
          </Link>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
