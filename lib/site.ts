const DEFAULT_SITE_URL = "https://sonu-designer.vercel.app";

function normalizeSiteUrl(value: string) {
  const hasScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(value);
  if (hasScheme && !/^https?:\/\//i.test(value)) return "";

  const candidate = hasScheme ? value : `https://${value}`;
  try {
    const url = new URL(candidate);
    if (
      !url.hostname ||
      (url.protocol !== "http:" && url.protocol !== "https:") ||
      url.username ||
      url.password
    ) {
      return "";
    }
    url.protocol = "https:";
    return url.origin;
  } catch {
    return "";
  }
}

export const SITE_URL =
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL?.trim() || "") ||
  DEFAULT_SITE_URL;
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-T5V3BVW6";

// Add verified profile URLs here when available. Empty values are omitted; the
// interface never invents social accounts.
export const SOCIAL_LINKS = [
  { label: "BEHANCE", href: "" },
  { label: "DRIBBBLE", href: "" },
  { label: "LINKEDIN", href: "" },
  { label: "INSTAGRAM", href: "" },
  { label: "UPWORK", href: "" },
] as const;

export const PROJECT_TYPES = [
  "UI/UX Design",
  "Product Design",
  "SaaS Website",
  "Website Design / Development",
  "Product Photography",
  "AI / UGC Content",
  "Motion Graphics / Video Editing",
  "Something Else",
] as const;
