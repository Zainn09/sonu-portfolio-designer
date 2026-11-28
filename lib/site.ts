export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-T5V3BVW6";

// Add verified profile URLs here before launch. Empty values are intentionally
// rendered as editable placeholders rather than invented social accounts.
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
