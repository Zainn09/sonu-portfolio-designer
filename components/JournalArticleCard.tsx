import Link from "next/link";
import { getJournalReadingMinutes, type JournalArticle } from "@/lib/journal";

const coverNumbers = ["01", "02", "03", "04", "05"];

/** Editorial typographic cover for a real, authored Journal note (not stock imagery). */
export function JournalArticleCard({
  article,
  index = 0,
}: {
  article: JournalArticle;
  index?: number;
}) {
  if (article.status !== "published") return null;
  return (
    <article className={`journal-card journal-card--${article.coverStyle}`}>
      <Link className="journal-card__link" href={`/journal/${article.slug}`}>
        <div
          className={`journal-cover journal-cover--${article.coverStyle}`}
          aria-hidden="true"
        >
          <span className="journal-cover__top">SONU / FIELD NOTE</span>
          <span className="journal-cover__number">
            {coverNumbers[index % coverNumbers.length]}
          </span>
          <span className="journal-cover__title">{article.shortTitle}</span>
          <span className="journal-cover__label">{article.coverLabel}</span>
          <i className="journal-cover__shape journal-cover__shape--one" />
          <i className="journal-cover__shape journal-cover__shape--two" />
          <span className="journal-cover__category">{article.category}</span>
        </div>
        <div className="journal-card__meta">
          <span>{article.category}</span>
          <span>{getJournalReadingMinutes(article)} MIN</span>
        </div>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
        <span className="journal-card__read">
          READ THE NOTE <i>↗</i>
        </span>
      </Link>
    </article>
  );
}
