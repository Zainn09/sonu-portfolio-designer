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
  updatedAt: string;
  artwork: ArtworkKind;
  description: string;
  seoTitle: string;
  seoDescription: string;
  note: string;
  role: string;
  deliverables: string;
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

const conceptNote = "SELF-INITIATED CONCEPT · NOT CLIENT WORK";
const updatedAt = "2026-11-28";

export const projects: Project[] = [
  {
    slug: "interface-study",
    number: "01",
    title: "Everyday — A calmer work dashboard",
    discipline: "UI/UX · Product systems",
    categories: ["UI/UX", "PRODUCT DESIGN"],
    year: "2026",
    updatedAt,
    artwork: "interface",
    description:
      "A self-initiated UI/UX concept for a calmer team dashboard, built around clear priorities, weekly focus, and useful project signals.",
    seoTitle: "Team Dashboard UI/UX Concept",
    seoDescription:
      "A self-initiated UI/UX design study for a calmer project dashboard, with clear priorities, weekly views, and accessible task flows.",
    note: conceptNote,
    role: "Concept direction, UI/UX, and interaction design",
    deliverables: "Dashboard, weekly view, task states, and responsive flow",
    featured: true,
    overview:
      "Everyday is a speculative workspace dashboard for small creative teams. The concept brings daily priorities, project health, and the next useful action into one focused view without pretending that every task is equally urgent.",
    objective:
      "Explore how a team can see what needs attention now while keeping longer-term work in view. The interface should make progress understandable at a glance and give people room to plan realistically.",
    challenge:
      "Work dashboards can become crowded with charts, alerts, and competing lists. The design question is how to show enough context to support a decision without turning the home screen into another source of noise.",
    direction:
      "A warm paper canvas, dark type, and a small lime accent create a steady visual rhythm. Clear grouping and direct labels carry more meaning than decorative data visualizations.",
    process:
      "The study begins with a simple daily flow: scan priorities, open a project, complete a task, and understand what changed. Each step is represented as a distinct state so the route stays easy to follow.",
    execution:
      "The concept includes a weekly overview, task list, progress markers, empty and active states, and a responsive layout. Motion is kept quiet so changes feel connected rather than attention-seeking.",
    finalWork:
      "The final direction is a focused dashboard concept with one clear next step, useful project context, and enough flexibility to work across desktop and mobile screens.",
    result:
      "This is a self-initiated design exercise, not a shipped product. It demonstrates an approach to product hierarchy and task flow; no client outcomes or performance results are claimed.",
  },
  {
    slug: "product-experience-study",
    number: "02",
    title: "Pause — A softer weekly planning flow",
    discipline: "Product design · Personal workflow",
    categories: ["UI/UX", "PRODUCT DESIGN"],
    year: "2026",
    updatedAt,
    artwork: "product",
    description:
      "A product design concept for planning a week with more breathing room, clearer priorities, and fewer steps between a thought and a useful plan.",
    seoTitle: "Weekly Planner Product Design Concept",
    seoDescription:
      "A product design concept for a calmer weekly planning experience, focused on easy capture, realistic pacing, and clear next steps.",
    note: conceptNote,
    role: "Product concept, user flow, and interface design",
    deliverables:
      "Capture flow, weekly plan, focus state, and responsive screens",
    featured: true,
    overview:
      "Pause explores a small planning tool for people who want to organize work without building a second job around the planner itself. The concept turns quick notes into a short, editable weekly plan.",
    objective:
      "Make it easy to capture a task, choose when it matters, and adjust the plan when the week changes. The experience should support a person’s attention instead of asking them to maintain a complicated system.",
    challenge:
      "Planning tools can reward over-planning. A long list may look complete while hiding what is actually possible today. This study asks how a product can make capacity visible and still leave the user in control.",
    direction:
      "Soft blocks, generous spacing, and a small set of actions create a slower visual pace. Priority is expressed through placement and language, not a wall of warning colors.",
    process:
      "The flow follows three moments: capture an idea, place it into a realistic time window, and return to the plan when something changes. The prototype keeps editing and moving tasks close at hand.",
    execution:
      "The design includes a quick-add state, weekly overview, focused task view, empty state, and a compact mobile layout. Each screen uses the same plain language and visual rules.",
    finalWork:
      "The concept presents a weekly planner that feels useful before it feels comprehensive. It focuses on a clear plan, visible breathing room, and easy changes when priorities shift.",
    result:
      "Pause is an original product-design concept. It is not a commercial app and has no user or business metrics; the outcome is a tested visual direction for a more humane planning flow.",
  },
  {
    slug: "saas-website-study",
    number: "03",
    title: "Plain Sight — A SaaS story made clear",
    discipline: "SaaS · Website design",
    categories: ["SAAS & WEBSITES", "WEB DEVELOPMENT"],
    year: "2026",
    updatedAt,
    artwork: "website",
    description:
      "A SaaS website concept that explains a fictional team workspace through plain-language messaging, specific product views, and a useful page sequence.",
    seoTitle: "SaaS Website Design Concept",
    seoDescription:
      "A SaaS website design concept for a focused team workspace, with plain-language messaging, a clear page flow, and responsive layouts.",
    note: conceptNote,
    role: "Messaging direction, page structure, and visual design",
    deliverables:
      "Landing page, feature story, product preview, and mobile layout",
    featured: true,
    overview:
      "Plain Sight is a speculative SaaS landing page for a fictional team workspace. The page helps a visitor understand who the product is for, what it helps them do, and what to explore next.",
    objective:
      "Create a clear path from first impression to product understanding. The visual system should feel distinctive but keep the value proposition, key workflow, and next step easy to find.",
    challenge:
      "Software sites often rely on broad claims and feature grids. A visitor can see that the product has many tools without understanding which problem it solves or how those tools work together.",
    direction:
      "A bold typographic opening is balanced by a quiet product preview and concise sections. The page uses one visual idea at a time so each detail has room to support the story.",
    process:
      "The structure follows common visitor questions: is this for me, what does it do, how does it work, and what should I do next? Each section answers one question before introducing another.",
    execution:
      "The study includes a responsive landing page, product feature sequence, proof area for verifiable information, and a clear call to action. Any example product data is illustrative, not a customer claim.",
    finalWork:
      "The final concept is a responsive SaaS page with a direct headline, a detailed product view, and a measured conversion path that gives visitors enough context to choose.",
    result:
      "Plain Sight is a self-initiated web design study. It does not represent a real SaaS company or report conversion results; it shows how page hierarchy can make a complex offer easier to understand.",
  },
  {
    slug: "website-build-study",
    number: "04",
    title: "The Local — A responsive studio website",
    discipline: "Web design · Front-end development",
    categories: ["SAAS & WEBSITES", "WEB DEVELOPMENT"],
    year: "2026",
    updatedAt,
    artwork: "development",
    description:
      "A responsive website concept for an independent creative studio, pairing editorial storytelling with a practical, accessible browsing experience.",
    seoTitle: "Responsive Studio Website Concept",
    seoDescription:
      "A responsive website design and development concept for an independent creative studio, with modular layouts and clear navigation.",
    note: conceptNote,
    role: "Visual system, responsive layout, and front-end concept",
    deliverables:
      "Studio home, project index, project detail, and mobile states",
    featured: false,
    overview:
      "The Local is a speculative website for a small creative studio that works across identity, digital, and image-making. It gives the studio a clear introduction and lets the work lead the conversation.",
    objective:
      "Build a digital home that feels expressive without slowing people down. The site should help visitors move from the studio’s point of view to selected work and a useful contact route.",
    challenge:
      "Creative studio websites can become visual experiments that hide the basics. A visitor should not have to search for the work, understand the studio, or find a way to make contact.",
    direction:
      "A modular grid, strong type, and a small set of repeating colors make the experience feel authored. Responsive layouts rearrange content rather than simply shrinking desktop sections.",
    process:
      "The concept maps the main routes first: home to work, work to detail, and detail to contact. Reusable components keep the project index consistent while allowing individual studies to have their own visual voice.",
    execution:
      "The design includes desktop and mobile navigation, a project archive, editorial detail pages, keyboard-visible focus states, and lightweight interactions. Each component is planned to remain useful without animation.",
    finalWork:
      "The finished study is a responsive studio-site system with an editorial home, browsable work index, and accessible paths to more information.",
    result:
      "This is a front-end and design concept, not a commissioned studio website. It demonstrates structure, responsive behavior, and interface details without claiming a launch or client result.",
  },
  {
    slug: "product-photography-study",
    number: "05",
    title: "Light, held — A product still-life study",
    discipline: "Product imagery · Art direction",
    categories: ["PHOTOGRAPHY"],
    year: "2026",
    updatedAt,
    artwork: "photography",
    description:
      "A visual study in product art direction, using form, reflection, and restrained color to make a simple object feel considered and memorable.",
    seoTitle: "Product Photography Art Direction Study",
    seoDescription:
      "A self-initiated product photography art-direction study using glass, light, shadow, and a restrained olive-and-lime palette.",
    note: conceptNote,
    role: "Art direction, composition, and image styling",
    deliverables:
      "Still-life frame, crop study, color direction, and image notes",
    featured: true,
    overview:
      "Light, held is a self-initiated product imagery concept. It explores how a glass object can be described through a few deliberate choices: a strong side light, a dark surface, and a vivid reflected color.",
    objective:
      "Create a memorable product frame that still feels clear. The object should remain the focus, while texture, shadow, and negative space build a distinct visual mood around it.",
    challenge:
      "A still life can become crowded with props and styling. The challenge is to create visual interest without making the viewer work to understand what the image is about.",
    direction:
      "The art direction pairs warm glass with cool stone and one olive accent. A single strong shadow gives the composition depth; open space keeps it calm and crop-friendly.",
    process:
      "The study starts with a simple form, tests its silhouette at thumbnail size, and then adds only the surfaces that help explain it. Light direction and crop are treated as part of the design, not as final polish.",
    execution:
      "The concept includes a primary still-life composition, close material details, and alternate crops for a product page and social placement. Color and proportions are presented as visual exploration, not product documentation.",
    finalWork:
      "The finished direction is a compact image series built around contrast, material, and one recognizable visual accent. Each frame has a clear subject and enough room to work across formats.",
    result:
      "This is an art-direction study rather than a client product shoot. It makes no claim about a real product; the value is in exploring how light and composition can give an object a clear visual story.",
  },
  {
    slug: "ai-ugc-content-study",
    number: "06",
    title: "No Script — An honest UGC-format study",
    discipline: "AI-assisted · Short-form storytelling",
    categories: ["AI / UGC"],
    year: "2026",
    updatedAt,
    artwork: "ugc",
    description:
      "A short-form content concept that explores an informal creator-led format while keeping fictional scenes separate from real reviews and customer stories.",
    seoTitle: "Honest UGC Content Concept",
    seoDescription:
      "An honest UGC-style content concept that separates fictional storytelling from real creator voices and customer testimonials.",
    note: "SELF-INITIATED CONCEPT · FICTIONAL STORY · NOT A TESTIMONIAL",
    role: "Format direction, storyboard, and disclosure design",
    deliverables:
      "Short-form storyboard, frame system, captions, and disclosure cues",
    featured: false,
    overview:
      "No Script is a speculative short-form content study about the line between a casual visual style and a real person’s experience. It keeps the tone direct while making the fictional nature of the scene clear.",
    objective:
      "Explore how a product story can feel immediate and human without inventing a customer, review, or result. The disclosure should travel with the visual, not hide in a note few people see.",
    challenge:
      "UGC-style work can be mistaken for a real endorsement when a scene uses familiar creator conventions. The design challenge is to borrow the format’s warmth without borrowing trust from a person who does not exist.",
    direction:
      "A close camera frame, short captions, and a clear concept label make the format recognizable. The visual is treated as a storyboard study, not documentary footage or customer evidence.",
    process:
      "The sequence is planned as a simple beginning, demonstration, and close. Each frame is reviewed for what a viewer could reasonably believe about the speaker, the product, and the source of the content.",
    execution:
      "The study includes a six-frame storyboard, caption direction, and a disclosure position that remains visible in vertical crops. Any human figure is a fictional visual element, never a testimonial source.",
    finalWork:
      "The final direction is an honest UGC-format concept with a clear source label and a product story that does not depend on fabricated social proof.",
    result:
      "This is a format and disclosure study, not a real campaign or customer endorsement. It has no performance claims; it demonstrates how creative work can remain engaging while being clear about what is fictional.",
  },
  {
    slug: "motion-edit-study",
    number: "07",
    title: "Afterimage — Type, tempo, and pause",
    discipline: "Motion design · Visual storytelling",
    categories: ["MOTION & VIDEO"],
    year: "2026",
    updatedAt,
    artwork: "motion",
    description:
      "A motion design concept built around moving type, precise timing, and a single sculptural form that gives a short visual sequence its rhythm.",
    seoTitle: "Motion Design Type Study",
    seoDescription:
      "A motion design study exploring type rhythm, pause, contrast, and a short visual sequence for digital launch storytelling.",
    note: conceptNote,
    role: "Motion direction, type system, and edit concept",
    deliverables:
      "Six-second sequence, title frame, motion rules, and sound notes",
    featured: true,
    overview:
      "Afterimage is a short motion study about what a pause can do. A sculptural object shifts through a dark field while type enters in measured beats, giving the viewer time to notice each change.",
    objective:
      "Create a compact visual sequence that feels energetic without moving constantly. The motion should guide attention, establish a recognizable rhythm, and remain clear when viewed without sound.",
    challenge:
      "A short edit has little time to explain itself. Too many transitions can flatten the pace, while too few can leave the idea feeling static. The sequence needs contrast, not a different effect in every beat.",
    direction:
      "Chrome, olive glass, and a line of acid light give the study a distinct visual anchor. Type is treated as part of the movement, with a quiet frame before the final reveal.",
    process:
      "The storyboard starts with still frames, then assigns a verb and a duration to each beat. Timing is reviewed in context so the transitions feel connected to the shape and the message.",
    execution:
      "The motion concept includes a six-second storyboard, typographic scale, transition notes, and a reduced-motion alternative. The art direction can work as a still, a loop, or a short title sequence.",
    finalWork:
      "The final frame system uses a strong diagonal, clean type, and one reveal. The sequence leaves enough stillness for the object and the message to remain easy to remember.",
    result:
      "Afterimage is a personal motion-design study, not a commissioned campaign. No distribution or view metrics are claimed; it is an exploration of how timing and restraint shape a visual story.",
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
