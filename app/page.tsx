import { JournalSection } from "@/components/JournalSection";
import PortfolioExperience from "@/components/PortfolioExperience";
import { SITE_URL } from "@/lib/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdullah",
  alternateName: "SONU",
  jobTitle: "UI/UX Designer, Product Designer, and Digital Creative",
  description:
    "Abdullah, known as SONU, works across digital products, websites, product imagery, and motion-led visual storytelling.",
  knowsAbout: [
    "UI/UX design",
    "Product design",
    "SaaS website design",
    "Website development",
    "Product photography",
    "Motion graphics",
    "Video editing",
    "AI-assisted visual content",
  ],
  ...(SITE_URL ? { url: SITE_URL } : {}),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SONU — Abdullah",
  description: "Portfolio of Abdullah, professionally known as SONU.",
  ...(SITE_URL ? { url: SITE_URL } : {}),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioExperience journalSection={<JournalSection />} />
    </>
  );
}
