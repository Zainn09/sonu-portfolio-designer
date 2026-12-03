import { growthJournalEntries } from "./journal-growth-articles";
import { additionalJournalEntries } from "./journal-additions";

export type JournalCategory =
  | "UI/UX Design"
  | "Product Design"
  | "SaaS & Website Design"
  | "Creative Process"
  | "Motion & Editing"
  | "Photography"
  | "AI / Visual Content"
  | "AI & Product Design"
  | "Accessibility"
  | "Conversion Design"
  | "Web Performance"
  | "Portfolio & SEO";

export type JournalCoverStyle = "ux" | "saas" | "motion" | "photography" | "ai";

export type JournalInlinePart =
  | string
  | { type: "link"; text: string; href: string; external?: boolean };

export type JournalColumn = {
  title: string;
  text: string;
  bullets: string[];
};

export type JournalDiagramStep = { title: string; detail: string };

export type JournalBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; parts: JournalInlinePart[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[] }
  | { type: "columns"; columns: JournalColumn[] }
  | {
      type: "diagram";
      title: string;
      description: string;
      steps: JournalDiagramStep[];
    }
  | {
      type: "table";
      caption: string;
      headers: string[];
      rows: string[][];
    };

export type JournalArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: JournalCategory;
  coverStyle: JournalCoverStyle;
  featuredImage?: string;
  featuredImageAlt?: string;
  publishedAt?: string;
  updatedAt?: string;
  body: JournalBlock[];
  seo: {
    title: string;
    description: string;
    primaryKeyword: string;
    secondaryKeywords: string[];
  };
  status: "draft" | "published";
};

const p = (text: string): JournalBlock => ({
  type: "paragraph",
  parts: [text],
});
const linkedP = (...parts: JournalInlinePart[]): JournalBlock => ({
  type: "paragraph",
  parts,
});
const h2 = (text: string): JournalBlock => ({
  type: "heading",
  level: 2,
  text,
});
const quote = (text: string): JournalBlock => ({ type: "quote", text });
const list = (...items: string[]): JournalBlock => ({ type: "list", items });
const columns = (...items: JournalColumn[]): JournalBlock => ({
  type: "columns",
  columns: items,
});
const tableBlock = (
  caption: string,
  headers: string[],
  rows: string[][],
): JournalBlock => ({ type: "table", caption, headers, rows });
const internalLink = (text: string, href: string): JournalInlinePart => ({
  type: "link",
  text,
  href,
});
const externalLink = (text: string, href: string): JournalInlinePart => ({
  type: "link",
  text,
  href,
  external: true,
});

export const journalEntries: JournalArticle[] = [
  ...growthJournalEntries,
  ...additionalJournalEntries,
  {
    slug: "start-with-the-moment-not-the-screen",
    title: "UI/UX Design Starts with the User, Not the Screen",
    excerpt:
      "Great UI/UX design starts with a real task. Learn how user goals, clear flows, helpful research, and accessible interfaces turn a screen into a better experience.",
    category: "UI/UX Design",
    coverStyle: "ux",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    status: "published",
    seo: {
      title: "UI/UX Design: Start with the User, Not the Screen",
      primaryKeyword: "UI/UX design process",
      secondaryKeywords: [
        "user-centered design",
        "UX research",
        "usability testing",
        "accessible interface design",
      ],
      description:
        "A practical guide to user-centered UI/UX design: understand the task, map the flow, build clear hierarchy, test early, and design for accessibility.",
    },
    body: [
      p(
        "Maybe you open an app because you need one answer before the bus arrives. Maybe you are setting up a new account while a meeting is about to start. In either case, you are not thinking about a button radius or a screen grid. You are trying to get something done. That small, ordinary moment is a useful place to begin UI/UX design. A screen is only one part of an experience; the task, the person, and the situation give it meaning.",
      ),
      h2("Start with the human moment"),
      p(
        "Before drawing a layout, describe the moment in plain words. Who is trying to do what, and why now? A person checking a delivery needs a quick, trusted answer. A person comparing plans needs differences they can understand. The details change, but the question stays useful: what would make this moment feel easier? Write one sentence about the situation without naming a screen or a feature. That sentence keeps the work connected to a real need.",
      ),
      p(
        "This does not mean every design decision must be based on a long research project. It means the team should be honest about what it knows and what it is guessing. A simple note about the user, their goal, and their constraints is already better than starting with a favorite template. It gives people something concrete to discuss, and it helps the designer explain why a choice belongs in the interface.",
      ),
      quote("Good design makes the next useful step easier to see."),
      h2("Separate the task from the feature"),
      p(
        "Teams often begin with a feature because features are easy to name: a dashboard, a filter, a profile page, or a new menu. But a feature is a tool, not the outcome. Ask what someone hopes to finish with it. A dashboard might help a manager spot a change. A filter might help a shopper compare a smaller set of choices. When you name the outcome first, it becomes easier to decide whether the feature is needed at all.",
      ),
      p(
        "A useful task statement is short and specific. For example: “I want to compare two plans and understand what I will pay each month.” That sentence suggests the information the design must make clear. It also reveals what would be frustrating: hidden fees, vague labels, or a comparison that forces the person to remember details from another page. The task statement is not final copy. It is a simple test for whether the interface is solving the right problem.",
      ),
      list(
        "What brought the person here today?",
        "What do they already understand, and what is new?",
        "What decision or action do they need to make?",
        "What could make them hesitate or lose confidence?",
        "What should happen after they take the next step?",
      ),
      h2("Map the flow before the pixels"),
      p(
        "A flow is the path from intention to outcome. It might be only two steps, or it might include a choice, a form, and a confirmation. Sketching that path before polishing screens helps expose missing information. If a person has to choose a plan before learning what each plan includes, the problem is not a color choice. The sequence itself needs work. A few boxes and arrows are often enough to see where the experience asks too much.",
      ),
      p(
        "Keep the map focused on what the person sees, decides, and does. Include the moments where the product responds: a saved change, an error, a loading state, or a completed task. These moments are easy to miss when a design shows only the ideal path. Real people mistype, change their minds, and need help. Planning for those ordinary events makes a product feel calmer and more dependable.",
      ),
      h2("Use research to replace guesses"),
      p(
        "Research does not have to mean a giant report. A short conversation, a careful look at support questions, or a simple test of a rough prototype can reveal where people get stuck. Ask open questions and listen for the words they use. If someone says, “I am not sure what happens next,” that is valuable evidence. It is more useful than asking whether they like a shade of blue, because it points to a problem the design can actually address.",
      ),
      linkedP(
        "A practical set of questions can come from the ",
        externalLink(
          "Nielsen Norman Group’s usability heuristics",
          "https://www.nngroup.com/articles/ten-usability-heuristics/",
        ),
        ". Use them as prompts about feedback, plain language, error recovery, and user control—not as a checklist that replaces judgment. If a project has little time, choose one important uncertainty and learn about that first. Small research is still research when it changes a decision.",
      ),
      h2("Let visual hierarchy do useful work"),
      p(
        "Once the flow makes sense, the screen can guide attention. Give the most important information a clear place. Make the main action easy to find, and keep supporting details available without letting them compete. This is what visual hierarchy is for. It is not a contest to make one element louder than every other element. It is a way to help a person understand what matters now and what can wait.",
      ),
      p(
        "Good hierarchy also makes a product easier to scan. Clear headings, familiar labels, readable type, and consistent spacing help people build a mental map. When every card looks equally important, the person has to do the sorting. When the design groups related information and shows a sensible order, it carries some of that effort for them. That is a real benefit, even if the interface looks quiet rather than dramatic.",
      ),
      h2("Make accessibility part of UI/UX design"),
      p(
        "A clear interface should work for people with different abilities, devices, and ways of interacting. Check that text has enough contrast, controls have useful labels, keyboard focus is visible, and important information is not communicated by color alone. These details help more than one group. A label that works with a screen reader can also help someone using voice control. Strong contrast can help a person reading on a phone in bright light.",
      ),
      linkedP(
        "The ",
        externalLink(
          "Web Content Accessibility Guidelines",
          "https://www.w3.org/TR/WCAG22/",
        ),
        " offer a shared reference for making digital content more accessible. A guide cannot know every person or every product, so use it alongside real feedback. Build accessibility into the first design pass instead of treating it as a final inspection. That usually makes the experience clearer for everyone and avoids expensive rework later.",
      ),
      h2("Prototype the riskiest idea early"),
      p(
        "A prototype is most useful when it answers a question. If the team is unsure whether people understand a new navigation pattern, prototype that pattern. If a long form feels difficult, test the sequence and the labels. Do not spend days polishing details that are not part of the uncertainty. A simple clickable flow can reveal whether the idea makes sense before the team invests in a complete build.",
      ),
      p(
        "When you watch a person try the prototype, give them a goal and let them think aloud. Resist the urge to teach the design while they use it. A pause, a wrong turn, or a question is information—not a reason to defend the screen. After the test, write down what happened and what changed in your understanding. The best outcome is not praise; it is a clearer next decision.",
      ),
      h2("Keep learning after launch"),
      p(
        "The first release is not the final truth about an experience. Look for patterns in questions, failed tasks, and places where people leave. Pair numbers with real context when you can. A click rate might show that a button is used, but a conversation can explain whether people understood it. Treat feedback as a way to improve the product, not as a score for the designer.",
      ),
      h2("Quick reference: connect the need to the next step"),
      columns(
        {
          title: "Understand the task",
          text: "Begin with the situation, the goal, and the limits around the task. This keeps early decisions grounded in what people need to do.",
          bullets: ["Name one user goal.", "List one important uncertainty."],
        },
        {
          title: "Check the experience",
          text: "Use a small flow or prototype to see whether the next action is understandable before polishing every screen.",
          bullets: [
            "Include errors and empty states.",
            "Record what changed after testing.",
          ],
        },
      ),
      tableBlock(
        "A simple UI/UX design review",
        ["Stage", "Ask", "Look for"],
        [
          ["Goal", "What is the person trying to do?", "A clear user outcome"],
          ["Flow", "What happens next?", "A sensible sequence"],
          ["Interface", "What needs attention now?", "Readable hierarchy"],
          ["Test", "Where did someone hesitate?", "Evidence for a revision"],
        ],
      ),
      linkedP(
        "If you are working on a product website as well as an interface, continue with ",
        internalLink(
          "the practical SaaS website design guide",
          "/journal/a-saas-website-should-explain-one-thing-at-a-time",
        ),
        ". You can also browse the ",
        internalLink("full design journal", "/journal"),
        " for related notes. Start with the moment, learn what matters, and let the screen become the clearest expression of that thinking.",
      ),
    ],
  },
  {
    slug: "a-saas-website-should-explain-one-thing-at-a-time",
    title: "SaaS Website Design: Explain One Thing at a Time",
    excerpt:
      "A practical guide to SaaS website design, from a clear product promise to useful proof, calm page structure, and an honest next step.",
    category: "SaaS & Website Design",
    coverStyle: "saas",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    status: "published",
    seo: {
      title: "SaaS Website Design: Explain One Thing at a Time",
      primaryKeyword: "SaaS website design",
      secondaryKeywords: [
        "SaaS landing page",
        "B2B website design",
        "product messaging",
        "website conversion design",
      ],
      description:
        "Learn a simple SaaS website design approach for clearer messaging, stronger product pages, useful proof, accessibility, and honest conversion paths.",
    },
    body: [
      p(
        "A SaaS website has a difficult job. It needs to explain a product, help the right people recognize themselves, answer sensible questions, and show what to do next. It has to do that while a visitor is scrolling, comparing options, or trying to understand a new kind of tool. When every section speaks at once, the page becomes busy without becoming clear. Good SaaS website design gives the story an order, so each part earns the next.",
      ),
      h2("Begin with one clear promise"),
      p(
        "Before choosing a hero image or writing a button label, describe the product in one plain sentence. Who is it for, what does it help them do, and what makes that useful? This is not a slogan exercise. It is a clarity check. If the sentence relies on words like “revolutionary” or “next-generation” but does not say what changes for the customer, keep working on it. A visitor should not have to translate marketing language into a real task.",
      ),
      p(
        "The promise should guide the whole page, but it should not claim more than the product can deliver. A focused statement is easier to remember and easier to support with proof. It also helps a team make hard choices. If a section does not help explain the promise, show how the product works, or answer a real question, perhaps it belongs somewhere else. Editing is part of design; a shorter page can be more persuasive when it keeps the useful detail.",
      ),
      quote(
        "Clarity is not less information. It is information in a helpful order.",
      ),
      h2("Know who needs the page"),
      p(
        "A product may serve several types of people, but they do not all arrive with the same question. A team lead may care about visibility and control. A person doing the daily work may care about speed and fewer repeated steps. A buyer may want to understand price, security, and support. Decide whose needs the main page should explain first. You can speak to other audiences later, but the first screen needs a clear point of view.",
      ),
      p(
        "Useful language comes from how people describe their work, not only from how a company describes its features. Read support questions, talk with sales and customer teams, and listen for phrases people repeat. Then use those words honestly. Do not imitate a customer voice or promise an outcome that the product cannot support. A page earns trust when its language sounds familiar and its detail holds up when someone looks closer.",
      ),
      h2("Give the story a useful sequence"),
      p(
        "A strong SaaS landing page often moves from recognition to understanding and then to action. First, help a visitor see whether the product is relevant. Next, explain what it does and show how it works. Then answer the questions that could stop a careful person from continuing. Only after that should the page ask for a commitment that matches the visitor’s level of interest.",
      ),
      list(
        "Name the problem in familiar, specific language.",
        "Show the product doing a real kind of task.",
        "Connect features to the work they make easier.",
        "Answer questions about price, setup, support, and fit.",
        "Offer a next step that feels appropriate, not forced.",
      ),
      p(
        "This order is a starting point, not a template to follow blindly. A small tool with a simple use may need a short page. A complex product may need more explanation, a comparison, or a guided demo. The page should follow the visitor’s questions, not an arbitrary number of sections. If you can explain why each block appears where it does, you are more likely to have a page with a real rhythm instead of a stack of boxes.",
      ),
      h2("Show the product, not just the promise"),
      p(
        "A clear screenshot, short walkthrough, or carefully chosen product detail can make an abstract offer easier to understand. Show the product in a way that answers a question. If you say it helps a team find a task, show where that task appears. If the main benefit is a simpler workflow, show the steps. A decorative interface mockup may look polished, but it does not help much if it could belong to any product.",
      ),
      p(
        "Keep the images legible and honest. Do not place text so small that nobody can read it, and do not show controls or results the product does not actually have. If a screen is conceptual, label it as a concept. If the product has a learning curve, explain that rather than pretending it is effortless. A realistic picture gives the visitor a better basis for deciding whether the product fits their needs.",
      ),
      h2("Use proof a visitor can check"),
      p(
        "Proof does not have to be a big performance number. It can be a real product screen, a transparent explanation of how a workflow works, a documented security practice, or a customer comment that has permission and context. The right proof depends on the claim. If the page says the product saves time, explain how the workflow changes. If it says the product is simple to use, let people inspect the interface.",
      ),
      p(
        "When evidence is not available, do not invent a statistic or write a testimonial that sounds real. You can still show what the product includes and where its limits are. Honest boundaries often make a page more useful because a visitor can judge fit sooner. This is also a practical way to reduce unproductive leads: people who understand the offer are more likely to ask the right questions and take the right next step.",
      ),
      h2("Design a calm and accessible page"),
      p(
        "SaaS sites often use motion, charts, gradients, and many feature cards to feel modern. Those tools can be useful, but they should not make it harder to read. Use clear headings, comfortable line lengths, readable contrast, and buttons that say what will happen. Make sure the page works with a keyboard and that important details remain understandable on a small screen. A calm design is not a boring design; it gives the message room to land.",
      ),
      linkedP(
        "For a wider view of what helps people use a site, the ",
        externalLink(
          "Nielsen Norman Group’s usability heuristics",
          "https://www.nngroup.com/articles/ten-usability-heuristics/",
        ),
        " are a useful reference. For search fundamentals, read Google’s ",
        externalLink(
          "SEO Starter Guide",
          "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        ),
        ". Both are reminders that useful structure and clear language matter more than decorating a page with every possible keyword.",
      ),
      h2("Make the next step feel fair"),
      p(
        "A call to action should match what the visitor knows. Someone who has just discovered the product may want to see a demo or explore an example. Someone comparing options may be ready to check pricing. Someone with a specific need may want to speak to a person. Offer a clear choice and explain what happens after it. Repeated pop-ups, false urgency, and buttons with vague labels can raise clicks for a moment while lowering trust.",
      ),
      p(
        "A good conversion is not simply a click. It is a next step that makes sense for both sides. Measure whether people understand the offer, reach the information they need, and continue with a reasonable expectation. If visitors frequently ask the same basic question, the page may be hiding an answer. If a form is abandoned, the request may be too long or too early. Design helps connect the business goal to a respectful experience.",
      ),
      h2("Review the page like a first-time visitor"),
      p(
        "Read the page from top to bottom without explaining it to yourself. Can you say what the product does after the first screen? Do the examples make the promise more concrete? Is the price or next step easy to find? Ask someone unfamiliar with the product to do the same. If they have to guess, treat that as useful feedback. You do not have to fix everything at once; choose the confusion that blocks the most important decision.",
      ),
      h2("Quick reference: explain, support, invite"),
      columns(
        {
          title: "Explain the offer",
          text: "State who the product helps, what it does, and what practical change a visitor can expect to explore.",
          bullets: ["Use one direct promise.", "Show a real workflow."],
        },
        {
          title: "Support the decision",
          text: "Use accurate details and proof that match the claim, then offer a next step that fits the visitor's readiness.",
          bullets: [
            "Answer common objections.",
            "Keep the call to action honest.",
          ],
        },
      ),
      tableBlock(
        "A useful SaaS landing-page content plan",
        ["Section", "Visitor question", "Useful response"],
        [
          ["Hero", "What is this?", "Audience and clear product promise"],
          ["Workflow", "How does it help?", "A concrete product example"],
          ["Proof", "Can I trust this?", "Verifiable facts and context"],
          [
            "Next step",
            "What happens now?",
            "A clear demo, trial, or contact route",
          ],
        ],
      ),
      linkedP(
        "For a related look at the product experience behind the page, read ",
        internalLink(
          "the UI/UX design guide",
          "/journal/start-with-the-moment-not-the-screen",
        ),
        ". If you are planning a website and want to talk through the structure, you can also ",
        internalLink("get in touch with SONU", "/#contact"),
        ". A SaaS website does not need to explain everything at once. It needs to make the next useful thing easy to understand.",
      ),
    ],
  },
  {
    slug: "motion-is-timing-before-it-is-transition",
    title: "Motion Design Is Timing Before It Is Transition",
    excerpt:
      "A practical guide to motion design and editing: use movement to clarify a story, guide attention, and make digital interactions feel more understandable.",
    category: "Motion & Editing",
    coverStyle: "motion",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    status: "published",
    seo: {
      title: "Motion Design: Timing Before Transition",
      primaryKeyword: "motion design",
      secondaryKeywords: [
        "motion graphics",
        "animation timing",
        "interface animation",
        "video editing principles",
      ],
      description:
        "Explore practical motion design and video editing principles: timing, hierarchy, interface feedback, reduced motion, and movement with a clear purpose.",
    },
    body: [
      p(
        "A quick blur, a clever reveal, a smooth curve—motion tools can make a screen or a video feel finished. But an effect is not automatically useful because it looks polished. The more important question is what the movement helps a viewer understand. Does it show that something changed? Does it connect two moments? Does it make a product detail easier to notice? Motion design works best when timing and meaning come before the transition.",
      ),
      h2("Give each movement a clear job"),
      p(
        "Before you choose an effect, describe what the motion should do with a simple verb. It might guide, reveal, confirm, connect, or emphasize. If a card expands, the movement should help someone understand that the card became a larger view. If a button responds, the change should confirm that it heard the input. A movement with a clear job is easier to design, easier to review, and easier to remove when it is not helping.",
      ),
      p(
        "This small habit also makes creative reviews more useful. Instead of asking whether an animation feels “cool,” ask whether it makes the relationship between two states clearer. If people understand the action faster, the motion may be working. If they notice the effect but miss the message, the effect may be competing with the story. The goal is not to avoid style. It is to make style support the experience rather than ask the viewer to work around it.",
      ),
      quote("A transition is a relationship between two moments."),
      h2("Let timing shape the message"),
      p(
        "Timing changes how a detail feels. A short pause can let a line of copy land. A slow reveal can give a product image a little space. A fast cut can create energy, but too many fast cuts can make every moment feel equally urgent. In an interface, a response that arrives too late can make someone wonder whether the action worked. Timing is not a finishing layer; it is part of the message itself.",
      ),
      p(
        "Start by choosing a natural rhythm for the task. A confirmation should feel immediate. A large panel may need a little more time to open so the eye can follow where it came from. A logo sting in an edit can have a different pace from a quiet product detail. These are not strict formulas. They are starting points that help the movement feel connected to the scale and purpose of what is changing.",
      ),
      h2("Build a rhythm the viewer can follow"),
      p(
        "A sequence becomes easier to read when it establishes a pattern. Repeated cuts, consistent transitions, or steady movement can help the eye know where to look. Once that rhythm exists, a deliberate break in the pattern has more weight. If every shot uses a new effect, there is no calm baseline. The viewer has to learn the visual language again and again instead of following the story.",
      ),
      p(
        "Think about stillness as part of the rhythm too. A still frame can be a useful breath between moving ideas. A pause can make a single word or product feature feel important without adding another effect. Editors sometimes worry that quiet moments will lose attention, but constant movement can be tiring. Contrast creates energy: when not everything moves, the moments that do move have a reason to stand out.",
      ),
      h2("Keep interface motion predictable"),
      p(
        "In a digital product, motion can explain cause and effect. A menu that opens from its button helps connect the control to the panel. A saved state that changes in place confirms an action without forcing a person to search for a message. A progress indicator can explain that work is happening. The movement should support the task and leave a clear way to continue, cancel, or undo when those options matter.",
      ),
      p(
        "Avoid making people wait for decoration. If a transition delays access to important information, shorten it or remove it. Do not use motion to hide a change that should be clear in the content. Test on ordinary devices, not only on a fast laptop. A beautifully timed interaction that stutters on a common phone is not a useful interaction. Performance is part of the feeling of motion design.",
      ),
      h2("Respect reduced-motion preferences"),
      p(
        "Some people feel dizzy, distracted, or uncomfortable when a screen moves too much. Others turn on a system preference because they simply want less animation. Offer a reduced-motion experience that keeps the important information and feedback but removes large or unnecessary movement. Avoid rapid flashes and do not rely on animation as the only way to show a change. A person should still be able to understand the interface when motion is limited.",
      ),
      linkedP(
        "The ",
        externalLink(
          "Material Design motion guidance",
          "https://m3.material.io/styles/motion/overview",
        ),
        " is a helpful reference for using motion to communicate rather than decorate. For implementation, MDN explains the ",
        externalLink(
          "prefers-reduced-motion media feature",
          "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion",
        ),
        ". Treat these resources as a start, then test the result with people and devices that reflect the real audience.",
      ),
      h2("Make editing choices that protect attention"),
      p(
        "Video editing has the same responsibility to the viewer’s attention. A cut should help reveal a new detail, change the pace, or move the story forward. A sound effect should support the action instead of masking unclear information. Captions and readable text give more people a way into the story, especially when sound is off. Check that the important message remains understandable even if someone watches quickly or on a small screen.",
      ),
      list(
        "Give every transition a clear purpose.",
        "Keep one main focal point in each beat.",
        "Use a pause when the message needs space.",
        "Check captions, contrast, and reduced-motion behavior.",
        "Remove any effect that delays understanding.",
      ),
      h2("Make a small motion system"),
      p(
        "A reusable motion system does not need a large library. A few consistent rules can be enough: where elements enter from, how fast small and large changes feel, which actions use a subtle fade, and which ones should happen instantly. Document those choices in simple words. That makes collaboration easier and prevents each screen or edit from inventing its own timing without a reason.",
      ),
      p(
        "Review the system in context. A transition that looks elegant once may become frustrating when repeated every time someone opens a menu. A video cut that feels energetic in a short clip may feel rushed across a full page. Try the work at real speed, on a real task, and with pauses between repetitions. Motion should feel good on the tenth use, not only during the first presentation.",
      ),
      h2("Review motion in its real context"),
      p(
        "A review is more useful when people see the motion at its real size and speed. Watch the clip on a phone, not only on a large studio screen. Try the interface with a mouse, a keyboard, and touch. Check it once with sound and once without. A transition that looks smooth in a presentation can feel slow when it appears every time someone opens a menu. Context changes the experience, so include it in the review.",
      ),
      p(
        "Ask a reviewer what they noticed first and what they think happened. If the answer matches the purpose of the movement, the motion is doing useful work. If they remember the effect but cannot explain the action, simplify it. You do not need a large research session to learn something. A short test with a clear question can show whether the timing helps, whether the message is readable, and whether a still moment would be kinder to the viewer.",
      ),
      h2("Keep the story ahead of the effect"),
      p(
        "When a motion choice feels impressive, ask what changed for the viewer. If the answer is clear, keep testing it. If the answer is only that the animation looks expensive, try a simpler version. Sometimes the strongest direction is a crisp cut, a short fade, or no movement at all. Choosing less can be a confident design decision when it helps the message arrive without noise.",
      ),
      h2("Quick reference: choose motion by its job"),
      columns(
        {
          title: "Interface motion",
          text: "Use small changes to connect a control with the response it caused, and let people continue without needless delay.",
          bullets: ["Confirm an action.", "Respect reduced-motion settings."],
        },
        {
          title: "Editorial motion",
          text: "Use cuts, holds, and reveals to give a short story rhythm while keeping captions and the main message easy to follow.",
          bullets: [
            "Keep one focal point per beat.",
            "Leave room for a pause.",
          ],
        },
      ),
      tableBlock(
        "Motion decisions at a glance",
        ["Purpose", "Good cue", "Review question"],
        [
          [
            "Confirm",
            "A fast, subtle state change",
            "Can someone tell the action worked?",
          ],
          [
            "Connect",
            "A transition between related states",
            "Does the movement explain the relationship?",
          ],
          [
            "Emphasize",
            "A measured reveal or pause",
            "Does the message remain the focus?",
          ],
          [
            "Reduce",
            "A still or low-motion alternative",
            "Is the content still clear without animation?",
          ],
        ],
      ),
      linkedP(
        "If you are starting with the product flow underneath the animation, read ",
        internalLink(
          "the UI/UX design guide",
          "/journal/start-with-the-moment-not-the-screen",
        ),
        ". For a different kind of visual storytelling, explore ",
        internalLink(
          "the product photography guide",
          "/journal/the-product-photo-starts-before-the-shutter",
        ),
        ". Timing gives a story its pace; purpose gives that pace a reason.",
      ),
    ],
  },
  {
    slug: "the-product-photo-starts-before-the-shutter",
    title: "Product Photography Starts Before the Shutter",
    excerpt:
      "A practical product photography guide to visual intent, lighting, composition, color, editing, and images that help people understand what they may buy.",
    category: "Photography",
    coverStyle: "photography",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    status: "published",
    seo: {
      title: "Product Photography: Plan Before the Shutter",
      primaryKeyword: "product photography",
      secondaryKeywords: [
        "product lighting",
        "ecommerce product images",
        "product photography tips",
        "image art direction",
      ],
      description:
        "Learn product photography basics: set a visual goal, shape light, compose with purpose, edit with care, and plan images for real product pages.",
    },
    body: [
      p(
        "A product photograph can make a useful object feel clear, desirable, trustworthy, or confusing. That feeling does not come from the camera alone. It begins with a decision about what the image needs to show. Is the important thing the material, the size, the way a part works, or the mood around the product? A little planning before the shutter helps the picture answer a real question instead of becoming a pretty frame without a job.",
      ),
      h2("Decide what the image should say"),
      p(
        "Start with the place where the image will live. A product page may need a clean hero image, a close view of a finish, and a frame that shows scale. A social post may need a stronger gesture or a setting that catches attention quickly. The channel changes the crop and the pacing, but the image should still be honest about the product. Think of one useful sentence the photograph should communicate, then plan the frame around it.",
      ),
      p(
        "It can help to choose a few words for the feeling before arranging the set. A skincare bottle might need to feel calm and precise; a tool might need to feel durable and easy to handle. Those words are not rules, but they give light, surface, color, and distance a shared direction. Without that direction, a shoot can collect attractive details that do not belong together. A small visual brief keeps the images connected to the product and its audience.",
      ),
      quote("The photograph starts with a question, not a shutter."),
      h2("Let light reveal the material"),
      p(
        "Light changes how a surface reads. A hard source can create crisp edges and strong texture. A larger, softer source can make reflections gentler and give a glossy object a smoother highlight. Neither look is automatically better. The useful choice is the one that shows the material in a way that matches the product and the purpose of the frame. Start simple, move the light, and watch how the shape changes before adding more equipment.",
      ),
      p(
        "Reflective products need special care because they show the room as well as the object. A dark shape in a glass bottle might be a flag, a camera, or a gap in the light. Small changes in angle can turn a distracting reflection into a clean edge. Matte products need a different kind of attention: too little separation can make their shape disappear. Look at the highlights and shadows as design elements, not as technical accidents to fix later.",
      ),
      h2("Build a composition with room to breathe"),
      p(
        "The product is not the only thing in the frame. Empty space, a supporting surface, a prop, and the crop all affect its scale and mood. Give each element a reason to be there. A simple background can help a detailed object stand out. A hand or familiar object can help show size when scale is difficult to judge. If a prop competes with the product, remove it. If the frame feels crowded, make fewer decisions rather than adding another decoration.",
      ),
      p(
        "Think about how the image will be cropped after the shoot. A wide hero area, a square card, and a vertical mobile placement may all need different space around the object. Keep important details away from edges that may be cut off. Check the composition at the size people will actually see it, not only on a large monitor. A strong photograph can lose its point when its subject becomes tiny in a thumbnail or the crop hides the useful detail.",
      ),
      h2("Plan the full image set"),
      p(
        "One image rarely has to do every job. A product story can use a clear hero view, a detail, a scale reference, a view of the product in use, and a few alternate angles. Planning the set together creates a more complete picture than asking one frame to explain everything. It also helps a team notice what is missing before the shoot ends. A short shot list is simple insurance against discovering later that no image shows the most important feature.",
      ),
      list(
        "Show the whole product clearly at least once.",
        "Include details that answer likely buying questions.",
        "Use a scale reference only when it helps understanding.",
        "Plan wide, square, and vertical crops before the shoot.",
        "Keep color and light consistent across the image set.",
      ),
      p(
        "A useful shot list can include both practical and expressive views. Practical frames help people inspect the product. Expressive frames build a feeling and make the set memorable. Keep both connected to the same visual direction. If every image has a different color, shadow, and background, the product may feel less consistent than it is. A family of images helps the brand feel considered without forcing every frame to look identical.",
      ),
      h2("Use color and props with intention"),
      p(
        "Color can create contrast, suggest a mood, or help a product stand out from a page. Props can add context, but they should not invent a use or result that the product cannot provide. If a scene includes ingredients, a lifestyle setting, or a person, make sure it represents the product fairly. A beautiful image can still mislead if it implies a size, effect, or included accessory that is not real.",
      ),
      p(
        "Simple backgrounds are often useful because they let the product remain the main event. That does not mean every photograph should be plain white. A textured surface or a strong color can add character when it has a connection to the product. Try removing one element at a time. If the image becomes clearer without a prop, the prop was probably doing more work for the composition than for the story.",
      ),
      h2("Edit to clarify, not to disguise"),
      p(
        "Editing can balance exposure, remove a temporary distraction, refine a crop, and keep a set consistent. It should not change the product into something a buyer will not receive. Pay close attention to color. A screen is not a perfect reference, but an extreme color shift can create the wrong expectation. Keep details believable, leave natural texture where it matters, and compare the final image with the real object when possible.",
      ),
      p(
        "For a product page, file size and crop matter too. Large images can slow a page, while images that are too small can look soft on a modern screen. Give each placement the format it needs. Add descriptive alternative text when an image conveys useful information, and avoid repeating the same keyword list in every description. Accessibility and search visibility both benefit when images are named and explained in a way that helps people understand them.",
      ),
      linkedP(
        "Adobe’s ",
        externalLink(
          "product photography guide",
          "https://www.adobe.com/creativecloud/photography/discover/product-photography.html",
        ),
        " is a helpful starting point for planning a simple setup. Google also explains ",
        externalLink(
          "how images can appear in Search",
          "https://developers.google.com/search/docs/appearance/google-images",
        ),
        ". Treat search as a reason to make images understandable and technically sound, not as a reason to stuff descriptions with repeated phrases.",
      ),
      h2("Make the picture useful wherever it appears"),
      p(
        "A product image often travels farther than the product page. It may appear in a search result, a saved post, a message, or a comparison someone is sharing with a friend. Keep the subject easy to identify and the crop clear enough to survive those different contexts. A consistent visual system can help people recognize the product, but it should not make every image feel like the same repeated template.",
      ),
      p(
        "Before calling a shoot complete, review the images as a set and ask what a new viewer can learn. Can they recognize the product? Can they see the material and scale? Does the scene match the real offer? Do the crops work on a phone? A few careful questions can reveal a missing frame while the camera is still ready. That is why product photography starts before the shutter: the strongest image is designed around what someone needs to see.",
      ),
      h2("Quick reference: plan the frame and the full set"),
      columns(
        {
          title: "Before the shoot",
          text: "Decide what the image needs to communicate and prepare light, props, surfaces, and crops around that purpose.",
          bullets: [
            "Write a one-line visual brief.",
            "Prepare a useful shot list.",
          ],
        },
        {
          title: "After the shoot",
          text: "Choose frames that answer real product questions, then edit for consistency without changing the product's appearance.",
          bullets: [
            "Check color against the real item.",
            "Export for each placement.",
          ],
        },
      ),
      tableBlock(
        "A practical product photography shot list",
        ["Frame", "What it explains", "Check before publishing"],
        [
          [
            "Hero view",
            "What the product looks like",
            "The full object reads clearly",
          ],
          [
            "Detail",
            "Material, finish, or feature",
            "The crop preserves useful context",
          ],
          ["Scale", "Size and proportion", "The reference is accurate"],
          [
            "In use",
            "How it fits a real situation",
            "The scene does not overpromise",
          ],
        ],
      ),
      linkedP(
        "For the page that will hold those images, explore ",
        internalLink(
          "the SaaS website design guide",
          "/journal/a-saas-website-should-explain-one-thing-at-a-time",
        ),
        ". For more notes on visual storytelling, visit the ",
        internalLink("SONU Journal", "/journal"),
        ". Good product photography does more than decorate a page. It helps people see, compare, and choose with confidence.",
      ),
    ],
  },
  {
    slug: "ai-assisted-content-should-not-borrow-trust",
    title: "AI Content and UGC: Keep Trust in the Picture",
    excerpt:
      "A plain-English guide to AI-assisted content and UGC-style video: disclose synthetic work, respect real people, and keep product claims honest.",
    category: "AI / Visual Content",
    coverStyle: "ai",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    status: "published",
    seo: {
      title: "AI Content and UGC: Design for Trust",
      primaryKeyword: "AI UGC content",
      secondaryKeywords: [
        "AI-assisted marketing content",
        "synthetic media disclosure",
        "UGC video",
        "responsible AI content",
      ],
      description:
        "Learn how to use AI-assisted content and UGC-style video without misleading people: disclose synthetic work, respect rights, and keep claims honest.",
    },
    body: [
      p(
        "AI tools can help a team explore a visual direction, test a short-video format, or make a concept easier to picture. The useful question is not only whether a tool can make something convincing. It is whether the audience will understand what they are seeing. When synthetic faces, voices, or scenes are presented like real customer stories, the work can borrow trust it did not earn. Honest design keeps the creative idea and the source of the idea clear.",
      ),
      h2("A style is not a source"),
      p(
        "UGC-style usually describes a format: a direct camera angle, a casual voice, a quick demonstration, or a creator-led story. It does not prove that a real customer made the content. A generated person is not a customer, and a scripted scene is not a personal review. Keep that distinction clear in the brief and in the final work. If the scene is synthetic, do not ask viewers to treat it as someone’s real experience.",
      ),
      p(
        "The same rule applies to quotes and outcomes. Do not invent a review, before-and-after result, or personal story because it makes an ad feel more relatable. A believable voice can be powerful, which is exactly why the source matters. If a real creator or customer is involved, get permission, preserve what they actually said, and explain any important relationship. Trust is part of the product experience, not a detail to add after launch.",
      ),
      quote("Make the work interesting. Make the method clear."),
      h2("Disclose the work in the right place"),
      p(
        "If AI materially shapes an image, voice, or scene, make the disclosure easy to notice where people see the work. Do not hide a label at the end of a long caption or place it somewhere viewers are unlikely to look. The wording can be simple: say what was generated or assisted, and say whether the people shown are fictional. The goal is not to make the content feel technical. It is to prevent a false impression.",
      ),
      p(
        "Different platforms, countries, and kinds of content may have different expectations. A disclosure should not be treated as a substitute for checking the rules that apply to a campaign. When a project includes endorsements, sponsorships, or product claims, review the relevant guidance and get qualified advice when needed. Clear labels help audiences, but they do not turn an unsupported claim into a fair one.",
      ),
      linkedP(
        "The U.S. Federal Trade Commission’s ",
        externalLink(
          "Disclosures 101 guide",
          "https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers",
        ),
        " explains basic disclosure practices for social media endorsements. It is a useful reference for that topic, not a complete rulebook for every AI use or every country. Always review the context of the work before publishing.",
      ),
      h2("Protect real people and their likenesses"),
      p(
        "A face and a voice carry identity. Before using a real person’s image, recording, or personal story, get clear permission for the intended use. Be specific about where the content may appear, how long it may run, and whether it can be edited or used to create new versions. A person should not discover that their likeness has been used in a new context they never agreed to. Good creative work respects people before it asks for attention.",
      ),
      p(
        "Synthetic likenesses need care too. Avoid generating a person who could be mistaken for a real customer, expert, or public figure. Do not use a real person’s face or voice as a shortcut to credibility. If a concept needs a human presence, use a clearly fictional character or work with a real creator under an honest agreement. The point is not to avoid people in creative work. It is to avoid making identity feel like an unowned asset.",
      ),
      h2("Keep product claims grounded"),
      p(
        "AI can help make a scene look polished, but it cannot make a product claim true. Check every statement about performance, health, money, safety, or results against reliable information. Make sure images do not imply that an accessory is included when it is not, or that a product has a feature it does not have. If a scene is illustrative, say so. A clear boundary protects the audience and gives the brand a more durable relationship with them.",
      ),
      p(
        "A useful review asks two questions. First, could a reasonable viewer mistake this scene for documentary evidence or a real customer account? Second, does the content promise something the product can actually support? If either answer is uncertain, revise the scene, add a clear label, or choose a different idea. These checks are faster than dealing with confusion after people have already shared the content.",
      ),
      h2("Use AI to explore, not to impersonate"),
      p(
        "There are many ways to make an AI-assisted idea engaging without pretending it is real. Use a graphic transformation, a surreal setting, a typographic reveal, or a sequence that shows the product from an unexpected angle. A concept can be playful and memorable while remaining clear about how it was made. In many cases, showing the process becomes part of the visual story rather than an apology for using a tool.",
      ),
      list(
        "Label synthetic or AI-assisted content close to the work.",
        "Never invent a customer, review, quote, or result.",
        "Get permission before using real faces, voices, or stories.",
        "Check every product claim against evidence.",
        "Use a human review before publishing or reusing a variation.",
      ),
      p(
        "Human review matters because generative tools can create details that look plausible but are wrong. A hand may hold an object incorrectly. A label may change. A scene may include a symbol or cultural cue that the team did not intend. Look closely at the finished piece, not only at the prompt. Review the meaning, the source, and the detail. A fast tool still needs a careful creative decision.",
      ),
      h2("Keep the creative process easy to explain"),
      p(
        "A simple production note can help a team stay consistent. Record which tools were used, what parts of the work are synthetic, where disclosures should appear, and who approved the final output. This does not need to become a long policy document. A clear record helps editors, marketers, and partners understand the boundaries when the content is resized, translated, or reused later.",
      ),
      p(
        "Plan for the life of the asset. A clip can be separated from its caption, cropped into a shorter ad, or reposted months later. Put the context where it can travel with the work whenever possible. If a label disappears when the frame is cropped, include the disclosure in the video itself or create a safer version for that placement. Good design accounts for how people will actually encounter and share the content.",
      ),
      h2("Make a simple pre-publish check"),
      p(
        "Before a post goes live, ask someone who did not make it to watch once and describe what they believe. Do they think a real customer is speaking? Do they understand what was generated? Does the scene suggest a claim that the product cannot support? If their reading is different from the intended message, do not blame the viewer. Move the label, change the scene, or make the wording clearer. A short outside review can catch a confusing detail that feels obvious to the team.",
      ),
      p(
        "A small checklist also makes future versions easier to review. Record how the content was made, what permissions were checked, which claim supports the message, and where the disclosure must stay when the asset is resized. If the team is unsure whether a detail could mislead someone, choose the clearer option. A few minutes of care before publishing can save a much longer conversation after a confusing post has travelled.",
      ),
      h2("Earn attention without borrowing trust"),
      p(
        "A strong idea does not need to pretend that a fictional person is a real customer. Clear authorship can make a piece more memorable because it gives the audience a reason to trust the presentation. People may be curious about how a visual was made. They may appreciate a direct explanation. They can still enjoy the story while knowing what is real, what is synthetic, and what the product can do.",
      ),
      h2("Quick reference: make the source easy to understand"),
      columns(
        {
          title: "Synthetic content",
          text: "Treat generated people and scenes as creative material, not as proof that a customer used or endorsed something.",
          bullets: [
            "Label fictional scenes clearly.",
            "Check the content after generation.",
          ],
        },
        {
          title: "Real people",
          text: "Use real voices and likenesses only with informed permission and a clear agreement about where the content will appear.",
          bullets: [
            "Keep the person's meaning intact.",
            "Document usage permission.",
          ],
        },
      ),
      tableBlock(
        "A responsible AI and UGC review",
        ["Question", "If the answer is no", "Safer next step"],
        [
          [
            "Is the source clear?",
            "A viewer may assume it is real",
            "Add a visible disclosure",
          ],
          [
            "Is the person represented fairly?",
            "The likeness or story may be misused",
            "Get permission or fictionalize",
          ],
          [
            "Can the claim be supported?",
            "The message may mislead",
            "Verify, qualify, or remove it",
          ],
          [
            "Will context survive a crop?",
            "A label may disappear",
            "Place context in the asset",
          ],
        ],
      ),
      linkedP(
        "For Google's broader advice on useful content, see its ",
        externalLink(
          "people-first content guidance",
          "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        ),
        ". It is about making content that serves people, not a specific AI disclosure rule. For more on visual storytelling, read ",
        internalLink(
          "the motion design guide",
          "/journal/motion-is-timing-before-it-is-transition",
        ),
        " or return to the ",
        internalLink("SONU Journal", "/journal"),
        ". Use the tool to explore. Use clear language to protect the trust that makes the work matter.",
      ),
    ],
  },
];

export function getJournalWordCount(article: Pick<JournalArticle, "body">) {
  const text = article.body
    .map((block) => {
      if (block.type === "heading" || block.type === "quote") return block.text;
      if (block.type === "list") return block.items.join(" ");
      if (block.type === "columns")
        return block.columns
          .map((column) =>
            [column.title, column.text, ...column.bullets].join(" "),
          )
          .join(" ");
      if (block.type === "diagram")
        return [
          block.title,
          block.description,
          ...block.steps.flatMap((step) => [step.title, step.detail]),
        ].join(" ");
      if (block.type === "table")
        return [block.caption, ...block.headers, ...block.rows.flat()].join(
          " ",
        );
      return block.parts
        .map((part) => (typeof part === "string" ? part : part.text))
        .join(" ");
    })
    .join(" ");

  return (text.match(/[A-Za-z0-9]+(?:[’'-][A-Za-z0-9]+)*/g) ?? []).length;
}

export function getJournalReadingMinutes(
  article: Pick<JournalArticle, "body">,
) {
  return Math.max(1, Math.ceil(getJournalWordCount(article) / 200));
}

export function getPublishedJournalEntries() {
  return journalEntries.filter((entry) => entry.status === "published");
}

export function getJournalArticle(slug: string) {
  return getPublishedJournalEntries().find((entry) => entry.slug === slug);
}
