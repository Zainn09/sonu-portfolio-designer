import Link from "next/link";
import { JournalCover } from "@/components/JournalCover";
import { getJournalReadingMinutes, type JournalArticle } from "@/lib/journal";

/** Editorial card for an authored Journal note, with a typographic cover fallback. */
export function JournalArticleCard({
  article,
  index = 0,
}: {
  article: JournalArticle;
  index?: number;
}) {
  if (article.status !== "published") return null;
  return (
    <article className="journal-card">
      <Link className="journal-card__link" href={`/journal/${article.slug}`}>
        <JournalCover article={article} />
        <div className="journal-card__meta">
          <span>{article.category}</span>
          <span>
            {String(index + 1).padStart(2, "0")} /{" "}
            {getJournalReadingMinutes(article)} MIN
          </span>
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
