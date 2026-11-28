export type JournalCategory =
  | "UI/UX Design"
  | "Product Design"
  | "SaaS & Website Design"
  | "Creative Process"
  | "Motion & Editing"
  | "Photography"
  | "AI / Visual Content";

export type JournalCoverStyle = "ux" | "saas" | "motion" | "photography" | "ai";

export type JournalBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[] };

export type JournalArticle = {
  slug: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  category: JournalCategory;
  coverStyle: JournalCoverStyle;
  coverLabel: string;
  readingMinutes: number;
  publishedAt?: string;
  updatedAt?: string;
  body: JournalBlock[];
  seo: { title: string; description: string };
  status: "draft" | "published";
};

export const journalEntries: JournalArticle[] = [
  {
    slug: "start-with-the-moment-not-the-screen",
    title: "Start with the moment, not the screen",
    shortTitle: "THE MOMENT / THE SCREEN",
    excerpt:
      "A useful interface begins with the thing someone is trying to do—not the component library waiting to be used.",
    category: "UI/UX Design",
    coverStyle: "ux",
    coverLabel: "A USER FLOW IS A STORY",
    readingMinutes: 4,
    status: "published",
    seo: {
      title: "Start with the moment, not the screen — SONU Journal",
      description:
        "A practical way to begin UI/UX design: understand the user moment, map the decision, then shape the screen around it.",
    },
    body: [
      {
        type: "paragraph",
        text: "A blank frame can make a designer want to start arranging things. A navigation bar, a card, a clean button. It feels like progress because the page is getting shape. But the most useful first question is usually smaller: what is the person trying to do in this moment?",
      },
      { type: "heading", level: 2, text: "Find the moment of intent" },
      {
        type: "paragraph",
        text: "A product is used in situations, not in a vacuum. Someone may be checking a status between meetings, comparing two options, or trying to finish one task before moving on. The context changes what deserves attention. Begin by writing that moment in a sentence without mentioning a screen.",
      },
      {
        type: "quote",
        text: "“I need to understand what changed, and what I should do next.”",
      },
      {
        type: "paragraph",
        text: "That sentence is not a complete brief. It is a useful anchor. It separates the need from the interface that might eventually support it.",
      },
      { type: "heading", level: 2, text: "Map the decision before the layout" },
      {
        type: "paragraph",
        text: "Before moving into detailed UI, outline the decision the person needs to make. Keep the map plain. A few boxes and arrows can reveal where the experience asks for information, where it creates uncertainty, and where a person needs reassurance.",
      },
      {
        type: "list",
        items: [
          "What brought the person here?",
          "What do they already know?",
          "What information is missing?",
          "What is the clearest next action?",
          "What happens after they take it?",
        ],
      },
      {
        type: "paragraph",
        text: "This is not a substitute for research when research is needed. It is a way to make assumptions visible before they turn into polished screens.",
      },
      { type: "heading", level: 2, text: "Give the interface a reading order" },
      {
        type: "paragraph",
        text: "Once the flow makes sense, hierarchy can do its job. Put the most decision-relevant information where it is easiest to find. Let supporting detail stay available without competing for the same attention. The goal is not to make every element loud; it is to make the important thing legible.",
      },
      { type: "heading", level: 2, text: "Prototype the uncertainty" },
      {
        type: "paragraph",
        text: "A prototype is most useful when it helps answer a question. If the question is whether a sequence makes sense, prototype the sequence. If the uncertainty is about a dense screen, test the hierarchy. Keep the prototype as light as the question allows, then refine what the feedback actually changes.",
      },
      {
        type: "paragraph",
        text: "Start with the moment. Map what needs to happen. Then let the screen become the clearest expression of that thinking.",
      },
    ],
  },
  {
    slug: "a-saas-website-should-explain-one-thing-at-a-time",
    title: "A SaaS website should explain one thing at a time",
    shortTitle: "ONE THING / AT A TIME",
    excerpt:
      "A product website has limited attention to work with. Structure the story so a visitor can understand the offer before being asked to act.",
    category: "SaaS & Website Design",
    coverStyle: "saas",
    coverLabel: "PRODUCT / PAGE / PURPOSE",
    readingMinutes: 5,
    status: "published",
    seo: {
      title: "A SaaS website should explain one thing at a time — SONU Journal",
      description:
        "A practical editorial guide to SaaS website structure, product clarity, page hierarchy, and honest conversion design.",
    },
    body: [
      {
        type: "paragraph",
        text: "A SaaS website is often asked to do several jobs at once: explain a product, introduce a company, list features, answer objections, and invite someone to take action. When every section tries to do all of those jobs, the page becomes busy without becoming clearer.",
      },
      {
        type: "heading",
        level: 2,
        text: "Start with the sentence the page must earn",
      },
      {
        type: "paragraph",
        text: "Before choosing a hero image or writing a button label, write a plain sentence that says what the product helps someone do. Keep it specific enough to guide the page, but not so narrow that it becomes a slogan. If the sentence is difficult to write, the visitor will probably have to work to understand the product too.",
      },
      {
        type: "heading",
        level: 2,
        text: "Let the page unfold in a useful order",
      },
      {
        type: "paragraph",
        text: "A product page can move from recognition to understanding and then to action. One possible rhythm is: who it is for, what it helps with, what the product looks like, how a person might use it, what questions remain, and what they can do next. The order should come from the product and audience—not from a template checklist.",
      },
      {
        type: "list",
        items: [
          "Name the problem in familiar language.",
          "Show the product doing something specific.",
          "Explain the parts that make the experience useful.",
          "Answer the questions a careful visitor is likely to have.",
          "Offer a next step that matches their level of intent.",
        ],
      },
      { type: "heading", level: 2, text: "Use proof that can be checked" },
      {
        type: "paragraph",
        text: "Proof does not have to mean a performance number. It can be a real product screen, a clear explanation of how a workflow works, a verified customer quote, or a transparent description of what is included. If evidence is not available, do not manufacture it. Make the product itself easier to inspect.",
      },
      { type: "heading", level: 2, text: "Design the page as a sequence" },
      {
        type: "paragraph",
        text: "Treat each section as the next useful piece of context. A screenshot should answer a question. A feature list should connect to an outcome. A call to action should arrive when the visitor has enough information to choose it. That makes the page feel less like a stack of blocks and more like a conversation with a clear direction.",
      },
      {
        type: "paragraph",
        text: "The best SaaS pages do not explain everything at once. They make the next thing understandable, then let the visitor decide whether to keep going.",
      },
    ],
  },
  {
    slug: "motion-is-timing-before-it-is-transition",
    title: "Motion is timing before it is transition",
    shortTitle: "TIMING / BEFORE TRANSITION",
    excerpt:
      "A movement can clarify, connect, or distract. Decide what it is doing for the story before choosing how it looks.",
    category: "Motion & Editing",
    coverStyle: "motion",
    coverLabel: "PACE / PAUSE / PURPOSE",
    readingMinutes: 4,
    status: "published",
    seo: {
      title: "Motion is timing before it is transition — SONU Journal",
      description:
        "Thoughts on useful motion design and editing: start with timing, intention, hierarchy, and the viewer’s attention.",
    },
    body: [
      {
        type: "paragraph",
        text: "It is tempting to think of motion as a collection of effects: a reveal, a blur, a fast cut, a satisfying easing curve. Those are tools. The more important decision is whether movement helps someone understand what is happening.",
      },
      { type: "heading", level: 2, text: "Give the movement a verb" },
      {
        type: "paragraph",
        text: "Before choosing a transition, describe what the motion should do. Does it connect two states? Direct attention? Show that something has changed? Add emphasis to a phrase? If the movement has no clear verb, it may be decoration looking for a reason.",
      },
      {
        type: "quote",
        text: "“A transition is a relationship between two moments.”",
      },
      { type: "heading", level: 2, text: "Pacing is part of the message" },
      {
        type: "paragraph",
        text: "In an edit, the length of a pause can make a detail feel considered or make it disappear. In an interface, a response that is too fast can feel abrupt; one that is too slow can make the system feel uncertain. Timing is not a finishing layer. It shapes how the message is read.",
      },
      {
        type: "heading",
        level: 2,
        text: "Build a rhythm, then break it with intent",
      },
      {
        type: "paragraph",
        text: "A sequence becomes easier to follow when it establishes a rhythm. Similar cuts, repeated motion, or a consistent pace can give the eye a pattern. A deliberate change then has somewhere to land. Without that setup, every moment competes to be the moment.",
      },
      {
        type: "list",
        items: [
          "Keep one clear focal point in each beat.",
          "Let movement support the reading direction.",
          "Use a pause when a detail deserves attention.",
          "Respect reduced-motion preferences in digital work.",
          "Remove any transition that does not help the story.",
        ],
      },
      { type: "heading", level: 2, text: "Edit for attention, not for noise" },
      {
        type: "paragraph",
        text: "A strong motion piece does not need constant movement. Contrast is useful: stillness gives a moving moment more weight, and a quiet frame gives typography room to speak. When every element moves, the viewer has nowhere to rest.",
      },
      {
        type: "paragraph",
        text: "The next time a transition feels impressive, ask what it changes for the viewer. If the answer is clear, keep it. If not, the edit may be stronger without it.",
      },
    ],
  },
  {
    slug: "the-product-photo-starts-before-the-shutter",
    title: "The product photo starts before the shutter",
    shortTitle: "LIGHT / SURFACE / FORM",
    excerpt:
      "A thoughtful product image begins with what the object should communicate, then uses light and composition to make that feeling visible.",
    category: "Photography",
    coverStyle: "photography",
    coverLabel: "LIGHT FINDS THE FORM",
    readingMinutes: 4,
    status: "published",
    seo: {
      title: "The product photo starts before the shutter — SONU Journal",
      description:
        "A considered approach to product photography through visual intent, light, surface, composition, and the final crop.",
    },
    body: [
      {
        type: "paragraph",
        text: "Before a product is photographed, it already has a material, a shape, a scale, and a point of view. The work is not only to make it visible. It is to decide what the image should help someone notice.",
      },
      {
        type: "heading",
        level: 2,
        text: "Choose the feeling before the setup",
      },
      {
        type: "paragraph",
        text: "A product can feel precise, warm, playful, quiet, or robust. Those words can guide choices about light, surface, distance, and contrast. They are not a substitute for a shot plan, but they keep the decisions connected to the purpose of the image.",
      },
      { type: "heading", level: 2, text: "Light reveals material" },
      {
        type: "paragraph",
        text: "Hard light can define edges and texture. Softer light can make reflections more gradual and give a surface a calmer presence. The useful question is not which setup is more professional; it is which one lets the material read the way the image needs it to.",
      },
      { type: "heading", level: 2, text: "Composition is a relationship" },
      {
        type: "paragraph",
        text: "The object is never the only thing in the frame. Empty space, a supporting surface, a shadow, and the crop all change its scale and mood. Give each element a reason to be there. If a prop competes with the product, remove it. If the crop makes the object feel disconnected, change the frame.",
      },
      {
        type: "list",
        items: [
          "Decide where the image will be used.",
          "Test the crop before the final setup.",
          "Watch the edges of reflective surfaces.",
          "Keep supporting elements subordinate.",
          "Review the frame at the size people will actually see it.",
        ],
      },
      { type: "heading", level: 2, text: "Think beyond the single frame" },
      {
        type: "paragraph",
        text: "A product story may need a hero image, a detail, a scale reference, and a tighter crop for mobile. Planning those needs together can create a more coherent set than trying to make one photograph do every job.",
      },
      {
        type: "paragraph",
        text: "The shutter is only one moment in the process. The photograph begins with intention, continues through light and composition, and ends in the context where the image will live.",
      },
    ],
  },
  {
    slug: "ai-assisted-content-should-not-borrow-trust",
    title: "AI-assisted content should not borrow trust it did not earn",
    shortTitle: "AI / HONESTY / TRUST",
    excerpt:
      "Synthetic visuals can help explore a format. They should never be passed off as a real person’s experience or a customer’s words.",
    category: "AI / Visual Content",
    coverStyle: "ai",
    coverLabel: "MAKE THE METHOD CLEAR",
    readingMinutes: 5,
    status: "published",
    seo: {
      title:
        "AI-assisted content should not borrow trust it did not earn — SONU Journal",
      description:
        "A clear, practical standard for AI-assisted visual content and UGC-style video: disclose synthetic work and never fabricate a testimonial.",
    },
    body: [
      {
        type: "paragraph",
        text: "AI-assisted tools can help explore a visual idea, test a format, or produce a clearly synthetic concept. The boundary becomes important when a scene is designed to look like a real person sharing a real experience.",
      },
      { type: "heading", level: 2, text: "A style is not a source" },
      {
        type: "paragraph",
        text: "UGC-style describes a format or visual language. It does not make a synthetic person an actual customer. A generated face, voice, or story should never be presented as an authentic testimonial, review, or personal result.",
      },
      { type: "heading", level: 2, text: "Be clear about what was made" },
      {
        type: "paragraph",
        text: "When AI materially contributes to a visual, say so in the context where the audience encounters it. Keep the label close to the work, not hidden in a note that no one is likely to see. If a real creator is involved, represent their role and words accurately.",
      },
      {
        type: "list",
        items: [
          "Label AI-generated or AI-assisted imagery clearly.",
          "Do not invent a customer, quote, review, or outcome.",
          "Get permission for real people, voices, and likenesses.",
          "Keep product claims accurate and reviewable.",
          "Use synthetic scenes for concepts without borrowing real-world credibility.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Use the tool to explore, not to impersonate",
      },
      {
        type: "paragraph",
        text: "A synthetic sequence can still have a strong visual idea: a product revealed through a simple gesture, a typographic moment, a surreal transition, or a fast edit designed to hold attention. The idea does not need a fabricated human endorsement to be compelling.",
      },
      { type: "heading", level: 2, text: "Trust is part of the design" },
      {
        type: "paragraph",
        text: "The most useful creative decision may be a disclosure, a source label, or a choice not to generate a person at all. Clear communication is not a constraint added after the visual. It is part of how the visual is designed.",
      },
      {
        type: "paragraph",
        text: "Make the work interesting. Make the method clear. Never ask a synthetic voice to borrow trust from a real person who does not exist.",
      },
    ],
  },
];

export function getPublishedJournalEntries() {
  return journalEntries.filter((entry) => entry.status === "published");
}

export function getJournalArticle(slug: string) {
  return getPublishedJournalEntries().find((entry) => entry.slug === slug);
}
