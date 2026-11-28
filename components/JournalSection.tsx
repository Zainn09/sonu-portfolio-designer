import Link from "next/link";
import { JournalArticleCard } from "@/components/JournalArticleCard";
import { getPublishedJournalEntries } from "@/lib/journal";
import { ArrowIcon } from "@/components/Icons";

/** Server-rendered so long-form article copy stays out of the homepage client bundle. */
export function JournalSection() {
  const entries = getPublishedJournalEntries();

  return (
    <section
      className="journal-section section-light"
      id="journal"
      aria-labelledby="journal-section-title"
    >
      <div className="site-shell">
        <div className="journal-section__heading" data-reveal>
          <h2 className="display-heading" id="journal-section-title">
            Ideas worth
            <br />
            <em>keeping around.</em>
          </h2>
          <p>
            Five practical, long-form guides on UI/UX design, SaaS websites,
            motion, product photography, and responsible AI-assisted content.
          </p>
        </div>
        <div className="journal-section__grid">
          {entries.map((article, index) => (
            <JournalArticleCard
              key={article.slug}
              article={article}
              index={index}
            />
          ))}
        </div>
        <div className="journal-section__foot">
          <span>
            {String(entries.length).padStart(2, "0")} GUIDES / BY ABDULLAH ·
            SONU
          </span>
          <Link className="text-link text-link--ink" href="/journal">
            READ THE JOURNAL <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
