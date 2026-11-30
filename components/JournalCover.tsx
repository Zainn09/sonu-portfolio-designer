import type { JournalArticle } from "@/lib/journal";

type JournalCoverProps = {
  article: JournalArticle;
  className?: string;
};

/** Uses a real featured image when supplied; otherwise the article title is the artwork. */
export function JournalCover({ article, className = "" }: JournalCoverProps) {
  const mediaClass = article.featuredImage
    ? "journal-cover--image"
    : "journal-cover--word-art";

  return (
    <div
      className={`journal-cover journal-cover--${article.coverStyle} ${mediaClass} ${className}`.trim()}
      aria-hidden="true"
    >
      {article.featuredImage ? (
        <img
          className="journal-cover__image"
          src={article.featuredImage}
          alt={article.featuredImageAlt || ""}
          loading="lazy"
        />
      ) : (
        <span className="journal-cover__word-art">{article.title}</span>
      )}
    </div>
  );
}
