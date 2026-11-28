export type ArtworkKind =
  | "interface"
  | "product"
  | "website"
  | "development"
  | "photography"
  | "ugc"
  | "motion";

export type ProjectCategory =
  | "UI/UX"
  | "PRODUCT DESIGN"
  | "SAAS & WEBSITES"
  | "WEB DEVELOPMENT"
  | "PHOTOGRAPHY"
  | "AI / UGC"
  | "MOTION & VIDEO";

export type Project = {
  slug: string;
  number: string;
  title: string;
  discipline: string;
  categories: ProjectCategory[];
  year: string;
  artwork: ArtworkKind;
  description: string;
  note: string;
  featured: boolean;
  overview: string;
  objective: string;
  challenge: string;
  direction: string;
  process: string;
  execution: string;
  finalWork: string;
  result: string;
};

const placeholder =
  "Project details to be added by Abdullah. This page is a replaceable case-study structure, not a claim about completed client work.";

export const projects: Project[] = [
  {
    slug: "interface-study",
    number: "01",
    title: "Interface design study",
    discipline: "UI/UX · Product design",
    categories: ["UI/UX", "PRODUCT DESIGN"],
    year: "TO BE ADDED",
    artwork: "interface",
    description:
      "A flexible home for a real interface or product-design project.",
    note: "CONCEPTUAL PLACEHOLDER · REPLACE WITH REAL WORK",
    featured: true,
    overview: placeholder,
    objective:
      "Add the verified objective and intended audience for this project.",
    challenge: "Describe the actual user, product, or communication challenge.",
    direction:
      "Document the chosen product and visual direction once supplied.",
    process:
      "Add the real steps taken: flows, wireframes, iterations, or prototypes.",
    execution:
      "List only the screens, components, and deliverables Abdullah actually created.",
    finalWork:
      "Replace the conceptual panels with approved final screens and prototypes.",
    result:
      "Add a verified outcome or delivery note. Do not add unverified metrics.",
  },
  {
    slug: "product-experience-study",
    number: "02",
    title: "Product experience study",
    discipline: "Digital product · Workflow",
    categories: ["UI/UX", "PRODUCT DESIGN"],
    year: "TO BE ADDED",
    artwork: "product",
    description:
      "A structured placeholder for a product experience, flow, or dashboard.",
    note: "CONCEPTUAL PLACEHOLDER · REPLACE WITH REAL WORK",
    featured: true,
    overview: placeholder,
    objective: "Add the verified product context and objective.",
    challenge: "Describe the real workflow or usability challenge.",
    direction:
      "Add the information hierarchy and product direction that were selected.",
    process:
      "Replace this copy with the actual flow, prototype, and iteration process.",
    execution:
      "List the product screens, states, and components actually delivered.",
    finalWork:
      "Replace with final product screens or an interactive prototype.",
    result: "Add a verified delivered outcome, if one is available.",
  },
  {
    slug: "saas-website-study",
    number: "03",
    title: "SaaS website study",
    discipline: "SaaS · Website design",
    categories: ["SAAS & WEBSITES", "WEB DEVELOPMENT"],
    year: "TO BE ADDED",
    artwork: "website",
    description:
      "A replaceable page for a SaaS website design and development project.",
    note: "CONCEPTUAL PLACEHOLDER · REPLACE WITH REAL WORK",
    featured: true,
    overview: placeholder,
    objective:
      "Add the verified website brief, audience, and business objective.",
    challenge:
      "Describe the real messaging, navigation, or conversion challenge.",
    direction: "Add the approved page structure and visual direction.",
    process:
      "Document only the real structure, responsive design, and build approach.",
    execution: "Add the exact pages and implementation work completed.",
    finalWork:
      "Replace with approved responsive screenshots or a live website link.",
    result: "Add a verified delivery or measured result only when supplied.",
  },
  {
    slug: "website-build-study",
    number: "04",
    title: "Website development study",
    discipline: "Digital experience · Development",
    categories: ["SAAS & WEBSITES", "WEB DEVELOPMENT"],
    year: "TO BE ADDED",
    artwork: "development",
    description:
      "A flexible structure for a real website build, from layout to launch.",
    note: "CONCEPTUAL PLACEHOLDER · REPLACE WITH REAL WORK",
    featured: false,
    overview: placeholder,
    objective: "Add the verified project brief and intended outcome.",
    challenge: "Describe the actual build or content challenge.",
    direction: "Add the real structure, component, or responsive direction.",
    process: "Add the actual workflow and tools only after they are confirmed.",
    execution: "List the pages, interactions, and implementation completed.",
    finalWork:
      "Replace the browser mockup with the shipped site or screenshots.",
    result: "Add a verified outcome or handoff note.",
  },
  {
    slug: "product-photography-study",
    number: "05",
    title: "Product photography study",
    discipline: "Product imagery · Art direction",
    categories: ["PHOTOGRAPHY"],
    year: "TO BE ADDED",
    artwork: "photography",
    description:
      "An editorial placeholder for product photography and visual direction.",
    note: "CONCEPTUAL PLACEHOLDER · REPLACE WITH REAL WORK",
    featured: true,
    overview: placeholder,
    objective: "Add the verified product and image purpose.",
    challenge:
      "Describe the real lighting, composition, or communication challenge.",
    direction: "Add the actual art direction and image treatment.",
    process: "Document the real setup, shot planning, and post-production.",
    execution: "List only imagery and edits that were personally created.",
    finalWork: "Replace with original product images and approved crops.",
    result: "Add a verified delivery note or usage context.",
  },
  {
    slug: "ai-ugc-content-study",
    number: "06",
    title: "AI / UGC content study",
    discipline: "AI-assisted · Short-form video",
    categories: ["AI / UGC"],
    year: "TO BE ADDED",
    artwork: "ugc",
    description:
      "A clearly labeled placeholder for AI-assisted or UGC-style content.",
    note: "CONCEPTUAL PLACEHOLDER · NOT A CUSTOMER TESTIMONIAL",
    featured: false,
    overview: placeholder,
    objective: "Add the verified content brief and intended channel.",
    challenge:
      "Describe the real story, format, or product communication challenge.",
    direction:
      "Note whether the work used AI assistance, real creators, or another method.",
    process: "Add the actual script, production, and edit process.",
    execution: "Describe only assets and edits created for the project.",
    finalWork:
      "Replace with approved footage and clearly identify synthetic elements.",
    result: "Add a verified delivery or performance result only if supplied.",
  },
  {
    slug: "motion-edit-study",
    number: "07",
    title: "Motion & editing study",
    discipline: "Motion graphics · Video editing",
    categories: ["MOTION & VIDEO"],
    year: "TO BE ADDED",
    artwork: "motion",
    description:
      "A replaceable home for motion design, editing, or visual storytelling.",
    note: "CONCEPTUAL PLACEHOLDER · REPLACE WITH REAL WORK",
    featured: true,
    overview: placeholder,
    objective: "Add the verified brief and intended viewing context.",
    challenge: "Describe the actual pacing, format, or visual-story challenge.",
    direction: "Add the selected storyboard, visual system, or edit direction.",
    process:
      "Document the real sequence, typography, transitions, and revision process.",
    execution:
      "List only motion, edit, and finishing work completed by Abdullah.",
    finalWork: "Replace with the approved film, reel, or selected frames.",
    result:
      "Add a verified delivery note or outcome. Do not invent view counts.",
  },
];

export const categories: Array<"ALL" | ProjectCategory> = [
  "ALL",
  "UI/UX",
  "PRODUCT DESIGN",
  "SAAS & WEBSITES",
  "WEB DEVELOPMENT",
  "PHOTOGRAPHY",
  "AI / UGC",
  "MOTION & VIDEO",
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
