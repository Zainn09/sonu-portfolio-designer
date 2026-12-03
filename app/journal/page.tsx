import type { Metadata } from "next";
import Link from "next/link";
import { JournalArticleCard } from "@/components/JournalArticleCard";
import { SONULogo } from "@/components/SONULogo";
import { getPublishedJournalEntries } from "@/lib/journal";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Journal — Notes from the overlap",
  description:
    "Read twelve practical design guides from Abdullah / SONU on content strategy, UX writing, AI product design, accessibility, SaaS, web performance, and visual storytelling.",
  alternates: SITE_URL ? { canonical: "/journal" } : undefined,
  openGraph: {
    title: "Journal — Notes from the overlap | SONU",
    description:
      "In-depth, plain-English guides on product thinking and visual storytelling by Abdullah / SONU.",
    type: "website",
    ...(SITE_URL
      ? {
          url: `${SITE_URL}/journal`,
          images: [
            {
              url: "/images/sonu-hero-poster.webp",
              alt: "SONU's editorial visual identity for practical design notes",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Journal — Notes from the overlap | SONU",
    description:
      "In-depth, plain-English guides on product thinking and visual storytelling by Abdullah / SONU.",
    ...(SITE_URL
      ? {
          images: [
            {
              url: "/images/sonu-hero-poster.webp",
              alt: "SONU's editorial visual identity for practical design notes",
            },
          ],
        }
      : {}),
  },
};

export default function JournalIndexPage() {
  const articles = getPublishedJournalEntries();
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "SONU Journal",
    description:
      "Plain-English, long-form design guides on product design and visual storytelling by Abdullah / SONU.",
    ...(SITE_URL ? { url: `${SITE_URL}/journal` } : {}),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: article.title,
        ...(SITE_URL ? { url: `${SITE_URL}/journal/${article.slug}` } : {}),
      })),
    },
  };

  return (
    <main className="journal-index">
      <header className="journal-header">
        <div className="site-shell journal-header__inner">
          <Link href="/" aria-label="SONU home">
            <SONULogo />
          </Link>
          <nav aria-label="Journal navigation">
            <Link href="/#work">WORK</Link>
            <Link href="/#about">ABOUT</Link>
            <Link href="/#contact">CONTACT</Link>
          </nav>
        </div>
      </header>
      <div className="site-shell">
        <div className="journal-index__kicker">
          <span>ABDULLAH / SONU</span>
          <span>
            NOTES FROM THE OVERLAP · {String(articles.length).padStart(2, "0")}{" "}
            PIECES
          </span>
        </div>
        <div className="journal-index__hero">
          <span className="eyebrow">JOURNAL / FIELD NOTES</span>
          <h1>
            Ideas worth
            <br />
            <em>keeping around.</em>
          </h1>
          <p>
            Plain-English guides to making digital products clearer, visual work
            more intentional, and motion more than decoration. Each note gives
            you ideas you can use in your next design decision.
          </p>
        </div>
        <div className="journal-index__rule">
          <span>ALL NOTES</span>
          <span>PRODUCT / IMAGE / MOTION</span>
        </div>
        <div className="journal-index__grid">
          {articles.map((article, index) => (
            <JournalArticleCard
              key={article.slug}
              article={article}
              index={index}
            />
          ))}
        </div>
        <div className="journal-index__back">
          <Link className="text-link text-link--ink" href="/">
            BACK TO SONU <span>↗</span>
          </Link>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
