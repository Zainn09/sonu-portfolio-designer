import { ImageResponse } from "next/og";
import { getJournalArticle } from "@/lib/journal";

type ImageProps = { params: Promise<{ slug: string }> };

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "SONU Journal article title in typographic artwork";

export default async function OpenGraphImage({ params }: ImageProps) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  const title = article?.title ?? "SONU Journal";
  const lightBackground = article?.coverStyle === "saas";

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          padding: "84px",
          background: lightBackground ? "#dcdbd4" : "#111210",
          color: lightBackground ? "#080808" : "#f4f2ed",
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: "100%",
            fontSize: title.length > 54 ? 68 : 88,
            fontWeight: 700,
            lineHeight: 0.98,
            letterSpacing: "-0.055em",
            fontStyle:
              article?.coverStyle === "motion" ||
              article?.coverStyle === "photography"
                ? "italic"
                : "normal",
          }}
        >
          {title}
        </div>
      </div>
    ),
    size,
  );
}
