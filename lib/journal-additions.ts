import type {
  JournalArticle,
  JournalBlock,
  JournalColumn,
  JournalInlinePart,
} from "./journal";

const publicationDate = "2026-11-28";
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

export const additionalJournalEntries: JournalArticle[] = [
  {
    slug: "ai-ux-design-human-centered-products",
    title: "AI UX Design: Build AI Features People Can Trust",
    excerpt:
      "A practical AI UX design guide to clear expectations, useful controls, responsible data choices, accessible interactions, and graceful recovery when AI is wrong.",
    category: "AI & Product Design",
    coverStyle: "ai",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    status: "published",
    seo: {
      title: "AI UX Design: A Human-Centered Product Guide",
      description:
        "Design trustworthy AI product experiences with clear expectations, visible controls, privacy care, accessible interaction, and useful recovery paths.",
      primaryKeyword: "AI UX design",
      secondaryKeywords: [
        "AI product design",
        "AI interface design",
        "human-centered AI",
        "AI onboarding design",
      ],
    },
    body: [
      p(
        "AI features are easy to announce and much harder to make genuinely useful. A button labelled “Ask AI” does not tell a person what will happen, what information the tool will use, or how reliable the answer may be. Strong AI UX design starts with the person’s task, not with the novelty of the model. The interface should make the benefit understandable, show its limits, and leave the user with a clear way to review or change the result.",
      ),
      h2("Start with the job, not the model"),
      p(
        "Before designing a prompt box, learn what people are trying to complete. They may want a first draft, a useful summary, a way to find a pattern, or help moving through a complex form. Those are different jobs. Some are well suited to a generated suggestion; others need a predictable rule or a human decision. Ask what is slow or confusing today, and test whether AI actually removes that difficulty without adding a new one.",
      ),
      p(
        "A useful product brief says who the feature helps, what information it needs, and what a good outcome looks like. It also names what the feature should not do. For example, a writing helper may suggest a clearer sentence, but it should not publish that sentence without approval. A search assistant may summarize a policy, but it should help the reader reach the original source. A narrow job is easier to explain, evaluate, and improve than a vague promise to make work smarter.",
      ),
      quote("Helpful AI gives people more control, not less."),
      h2("Set expectations before someone begins"),
      p(
        "People should know when AI is involved and what it can contribute before they rely on it. Use direct language close to the feature: say whether the tool drafts, summarizes, recommends, or generates. Do not hide important limits in a help center that a person may never open. If the feature can make mistakes, explain the kind of mistake that matters in this context and show how someone can check the answer.",
      ),
      p(
        "The first interaction is a good place to offer a short example. A sample prompt can show what kind of request works, while a concise note can explain what information is sent or stored. Keep the help specific to the task. A generic disclaimer full of technical language may protect the interface from questions, but it does not help the user make a good choice. Clear expectations make it easier to try the feature with sensible confidence.",
      ),
      h2("Show sources and uncertainty"),
      p(
        "A fluent answer can sound more certain than its evidence deserves. Where the product can show sources, let people open the original material and see how it supports the response. If an answer is based on a limited set of documents, state that boundary. If the system is unsure, make the uncertainty visible rather than smoothing it away with a confident tone. A person should be able to distinguish a verified fact from a suggestion that needs review.",
      ),
      p(
        "Confidence scores can look precise without being meaningful to the person using the product. Plain-language signals are often more helpful: “This summary uses the three files you selected,” or “Check the dates before sharing.” Give context that supports a decision. When the stakes are high, route the person to a qualified human or a reliable original source instead of encouraging them to treat a generated response as final advice.",
      ),
      h2("Keep correction and control close by"),
      p(
        "People need a practical way to disagree with an output. Let them edit a draft, change the instruction, undo an action, or start again without losing their original work. If a suggestion changes important content, show what changed. A small set of clear controls can communicate that the tool is assistive and that the person remains responsible for the final choice. Avoid presenting a generated answer as if it were an unquestionable system decision.",
      ),
      p(
        "Feedback controls should also have a purpose. A simple “useful” or “not useful” choice may help someone in the moment, but the interface should say if that feedback will be stored or used to improve the product. Do not ask people to label every response if the team will never act on those labels. A meaningful correction path is more valuable than an ornamental thumbs-up button because it helps the person recover and gives the team actionable learning.",
      ),
      h2("Plan for wrong answers and unavailable service"),
      p(
        "Every AI feature needs a calm path for errors, low-quality results, and temporary outages. Tell the user what happened in ordinary language and preserve the work they already entered. Offer a useful next step: retry, edit the request, use a standard search, or continue without AI. Do not make the AI path the only route through a task unless the product can genuinely support that promise. A fallback is part of the feature, not an afterthought.",
      ),
      p(
        "Design for the awkward cases as well as the polished demo. A response may be incomplete, too long, outdated, or irrelevant to the current task. A person may submit an empty request or change their mind while the system is working. Show progress without pretending that a result is ready. Keep actions understandable in loading, error, and success states so the interface remains usable when the underlying technology behaves imperfectly.",
      ),
      h2("Treat data and privacy as part of the experience"),
      p(
        "A helpful feature can still feel unsafe if people do not know what happens to the information they provide. Explain what data is needed, why it is needed, and where the person can find the product’s retention or privacy details. Ask only for information that helps complete the task. If a user can remove sensitive content or choose a different source, make that control easy to find before submission rather than after a concern appears.",
      ),
      linkedP(
        "For a broader framework to think about AI risks and trust, the ",
        externalLink(
          "NIST AI Risk Management Framework",
          "https://www.nist.gov/itl/ai-risk-management-framework",
        ),
        " is a useful starting point. It does not replace legal, security, or domain review. Bring product, design, engineering, and policy partners into the work early enough to shape the experience, not just approve it at the end.",
      ),
      h2("Make AI interactions accessible"),
      p(
        "An AI feature should work with keyboard navigation, screen readers, zoom, and reduced-motion preferences. Give controls meaningful labels and announce important status changes without interrupting the whole page. Do not rely on a color, animation, or tiny icon alone to explain that a response is generating or that a suggested change has been applied. Keep text readable, provide enough time to review a result, and make the next action visible in a predictable place.",
      ),
      p(
        "Accessibility also includes the language of the interaction. Avoid requiring people to invent a perfect prompt before they can begin. Offer examples, templates, and direct actions for common tasks, then let people refine their request. Keep the assistant’s language plain and avoid making a user feel at fault when the system misunderstands them. These choices help people with different levels of confidence, language fluency, and technical experience use the feature.",
      ),
      linkedP(
        "For a shared accessibility baseline, review the ",
        externalLink(
          "W3C Web Content Accessibility Guidelines",
          "https://www.w3.org/TR/WCAG22/",
        ),
        ". Apply the relevant guidance to the actual interaction and test it with people using different input methods.",
      ),
      h2("Test a real task, including the failure path"),
      p(
        "A clickable prototype can show whether a person understands where to start, but the test should include more than a perfect response. Try an ambiguous request, a wrong output, a missing source, and a failed connection. Ask people what they think the tool will do before they use it, then ask what they would do after seeing the result. Their answers reveal whether labels, explanations, and recovery controls are doing their job.",
      ),
      p(
        "Use an evaluation plan that matches the stakes. For a low-risk brainstorming feature, a small usability check may reveal whether the flow feels clear. A feature that influences finance, health, hiring, or safety needs much stronger subject-matter, privacy, and risk review. Measure useful outcomes such as task completion, correction effort, and whether people can verify important information. Adoption alone does not prove that an AI experience is helping.",
      ),
      list(
        "Name the user task the AI feature supports.",
        "Explain what the feature does and what it cannot promise.",
        "Keep editing, undo, and non-AI alternatives available.",
        "Show evidence or a clear route to check important answers.",
        "Test incorrect output, empty states, and service failures.",
        "Review privacy, accessibility, and high-stakes risks before release.",
      ),
      h2("Quick reference: make the feature useful and reviewable"),
      columns(
        {
          title: "Before launch",
          text: "Give the feature a narrow job and make its boundaries understandable before a person trusts the output.",
          bullets: ["Show what data is used.", "Write a clear fallback path."],
        },
        {
          title: "During use",
          text: "Keep the user in control by making answers editable, uncertainty visible, and next steps easy to find.",
          bullets: [
            "Support correction and undo.",
            "Link to sources where possible.",
          ],
        },
      ),
      tableBlock(
        "AI UX design: a practical review checklist",
        ["Experience moment", "Design question", "Useful evidence"],
        [
          [
            "Before use",
            "Does the person know what AI will do?",
            "Clear label and example",
          ],
          [
            "During use",
            "Can they see what is happening?",
            "Status and source context",
          ],
          [
            "After output",
            "Can they correct or verify it?",
            "Edit, undo, and original source",
          ],
          [
            "When it fails",
            "Can they finish the task another way?",
            "Helpful recovery and fallback",
          ],
        ],
      ),
      linkedP(
        "Good AI product design still depends on strong fundamentals. Revisit ",
        internalLink(
          "the user-centered UI/UX design guide",
          "/journal/start-with-the-moment-not-the-screen",
        ),
        " for research and usability thinking, and ",
        internalLink(
          "the guide to responsible AI and UGC content",
          "/journal/ai-assisted-content-should-not-borrow-trust",
        ),
        " for disclosure and source clarity. Start with a real human need, keep the person in control, and use AI only where it makes the task clearer or more manageable.",
      ),
    ],
  },
  {
    slug: "website-accessibility-checklist-inclusive-design",
    title: "Website Accessibility Checklist: Design for More People",
    excerpt:
      "Use this website accessibility checklist to improve contrast, headings, keyboard access, forms, motion, and testing with practical WCAG-aligned steps.",
    category: "Accessibility",
    coverStyle: "ux",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    status: "published",
    seo: {
      title: "Website Accessibility Checklist for Inclusive Design",
      description:
        "Use this practical website accessibility checklist to improve contrast, keyboard access, forms, headings, motion, and testing with WCAG guidance.",
      primaryKeyword: "website accessibility checklist",
      secondaryKeywords: [
        "accessible website design",
        "WCAG 2.2 checklist",
        "inclusive UX design",
        "keyboard accessibility",
        "website accessibility testing",
      ],
    },
    body: [
      p(
        "An accessible website lets more people find information, understand it, and complete a task. It also tends to be easier to use in ordinary situations: on a small screen, in bright light, with one hand, or when someone is tired and moving quickly. This website accessibility checklist is a practical place to begin. It is not a substitute for expert testing or a complete legal review, but it can help a team catch common barriers while there is still time to improve the design.",
      ),
      h2("Start with the task, not a score"),
      p(
        "A checklist is useful when it supports a real experience. Choose a common task such as finding a service, comparing plans, or sending a message. Follow the whole journey from the first heading to the confirmation. Notice whether the page communicates its structure, whether controls can be reached, and whether errors explain how to recover. A high score on one automated scan is not proof that every person can complete that task.",
      ),
      p(
        "Accessibility is not one special feature or a final pass before launch. It is a way of making choices about content, interaction, code, and visual design together. Designers can plan readable hierarchy and clear focus states. Writers can use direct labels and helpful instructions. Developers can make semantic structure work with assistive technology. When the team shares responsibility, fixes happen earlier and less work needs to be rebuilt later.",
      ),
      quote("Make the important task possible in more than one way."),
      h2("Check text, contrast, and page structure"),
      p(
        "Use headings in a logical order so people can understand the page and move through it by section. Write link labels that describe where they go instead of repeating “click here.” Keep paragraphs readable and make sure the text can be enlarged without being cut off. Color contrast matters for small text, controls, and important graphics. Do not rely on color alone to show an error, a selected state, or a difference between options.",
      ),
      p(
        "Visual clarity begins with content as well as color. A heading such as “What happens next?” tells a person more than “Details.” Instructions should appear near the control they explain. If a page has a complex layout, group related information and make the reading order sensible when the columns stack on a phone. These small details lower the amount of guesswork and help people scan the page in the way that works for them.",
      ),
      h2("Make every control work with a keyboard"),
      p(
        "Put the mouse aside and move through the page using a keyboard. Can you reach every link, menu item, form control, and dialog? Is the current focus visible? Does the order make sense? Check that a person can open and close overlays without getting trapped, and that keyboard actions do not trigger a control by accident. A clear focus ring is not a visual flaw; it is an important signpost for people who navigate without a pointer.",
      ),
      p(
        "Touch targets need room too. A small icon packed between other controls can be hard to tap, especially for someone with limited dexterity. Give controls a clear label and enough space to activate them. If an action is destructive or difficult to undo, explain it and avoid making it easy to trigger accidentally. Keyboard and touch checks often reveal the same deeper problem: the interface has not clearly described its available actions.",
      ),
      h2("Design forms that help people recover"),
      p(
        "Forms are a common place where accessible design has a direct effect on completion. Give each field a visible label that remains available after someone starts typing. Do not use placeholder text as the only instruction. Explain required fields, acceptable formats, and why sensitive information is needed. If an error appears, identify the field and say how to fix it in plain language. Do not erase correct answers when a submission needs attention.",
      ),
      p(
        "A helpful form also respects the person’s time. Ask only for information needed at this step, and let people review important details before sending. If there are several stages, show where they are and what remains. After submission, give a clear confirmation or a useful explanation of what went wrong. A form is part of the service, not a separate technical chore, so its instructions should feel like a helpful conversation.",
      ),
      h2("Handle images, audio, and motion thoughtfully"),
      p(
        "Give informative images alternative text that explains the point of the image in its context. Decorative images should not add noisy, meaningless descriptions. Captions make video content available to people who are deaf or hard of hearing and useful to anyone watching without sound. If audio starts automatically, provide clear controls. Avoid flashing content that could create harm, and make moving content pausable when it continues for a long time.",
      ),
      p(
        "Respect a person’s reduced-motion setting and avoid using movement as the only way to communicate a change. A subtle transition can support orientation, but the task should still be clear when that transition is removed. Check zoom and text spacing as well. People may enlarge text or change display settings to make a page comfortable. The layout should adapt without hiding information or forcing unnecessary sideways scrolling.",
      ),
      linkedP(
        "The ",
        externalLink(
          "W3C Web Content Accessibility Guidelines 2.2",
          "https://www.w3.org/TR/WCAG22/",
        ),
        " provide a shared technical reference. The W3C also offers practical ",
        externalLink(
          "forms guidance",
          "https://www.w3.org/WAI/tutorials/forms/",
        ),
        " for labels, instructions, and error messages. Use current standards alongside feedback from people who use assistive technology; a checklist cannot replace their experience.",
      ),
      h2("Use a mix of checks and real feedback"),
      p(
        "Automated accessibility tools can find useful issues such as missing labels or some contrast problems, so include them in a normal development workflow. They cannot decide whether instructions are understandable, whether a reading order makes sense, or whether a person can complete an unfamiliar task. Manual keyboard testing, zoom checks, screen-reader review, and feedback from disabled users reveal different things. Each method answers a different question.",
      ),
      p(
        "Plan the review around real tasks and a range of people. Invite participants with different ways of navigating, reading, hearing, and understanding content. Give them a goal without coaching every step, then watch where the interface creates friction. Ask what felt difficult and what they expected to happen. Treat the feedback as evidence about the design, not as a test of the participant. Share decisions and fixes across the team so the learning carries forward.",
      ),
      p(
        "Keep a short record of the barrier, the page or component where it appeared, and the next action the team agreed to take. This makes accessibility work easier to prioritize and helps prevent a fix from disappearing during a redesign. Re-test after changes because one adjustment can create a new issue elsewhere. A labeled button may fix one screen-reader problem but change the button's visible wording; a layout change may improve zoom on one device but hide a key action on another. A small, repeatable review is more useful than a large audit that nobody can maintain.",
      ),
      p(
        "Set a clear owner for follow-up and include accessibility in normal design reviews, content checks, and quality assurance. When a new page or component is built from an existing system, check whether the system itself provides the right defaults. Teams can share patterns for accessible forms, menus, and error messages so each project does not start over. Keep the patterns open to feedback: a reusable component is only helpful when people can use it in the real context where it appears.",
      ),
      list(
        "Can the page be used with a keyboard alone?",
        "Is focus visible and is the reading order logical?",
        "Do text and controls have enough contrast?",
        "Are labels, instructions, and errors clear without placeholders?",
        "Can people pause or reduce unnecessary motion?",
        "Have real users tested a meaningful task?",
      ),
      h2("Quick reference: check the whole experience"),
      columns(
        {
          title: "Before development",
          text: "Build access into the structure and language before a polished interface makes changes feel expensive.",
          bullets: ["Use meaningful headings.", "Write labels and error copy."],
        },
        {
          title: "Before release",
          text: "Test the same task with different input methods and confirm that fixes work on the devices people actually use.",
          bullets: [
            "Check keyboard and zoom.",
            "Invite assistive-technology feedback.",
          ],
        },
      ),
      tableBlock(
        "Website accessibility checklist by component",
        ["Component", "Check", "Helpful outcome"],
        [
          ["Text", "Headings, contrast, and zoom", "Content stays readable"],
          [
            "Navigation",
            "Keyboard order and visible focus",
            "Every destination is reachable",
          ],
          [
            "Forms",
            "Labels, instructions, and errors",
            "People can correct and submit",
          ],
          [
            "Media",
            "Captions, alt text, motion controls",
            "Meaning is not locked to one sense",
          ],
        ],
      ),
      linkedP(
        "For a stronger foundation, revisit ",
        internalLink(
          "the UI/UX design guide",
          "/journal/start-with-the-moment-not-the-screen",
        ),
        " and ",
        internalLink(
          "the guide to Core Web Vitals and site performance",
          "/journal/core-web-vitals-website-speed-seo",
        ),
        ". Accessibility is an ongoing part of product quality. Keep checking real tasks, make changes visible, and give people a fair way to use the experience.",
      ),
    ],
  },
  {
    slug: "saas-landing-page-design-conversion-guide",
    title: "SaaS Landing Page Design: Turn Clarity into Action",
    excerpt:
      "A practical SaaS landing page design guide to positioning, clear product proof, accessible page structure, useful calls to action, and better visitor decisions.",
    category: "Conversion Design",
    coverStyle: "saas",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    status: "published",
    seo: {
      title: "SaaS Landing Page Design: UX and Conversion Guide",
      description:
        "Plan a SaaS landing page with clear positioning, useful product proof, readable sections, honest calls to action, and practical conversion testing.",
      primaryKeyword: "SaaS landing page design",
      secondaryKeywords: [
        "high-converting SaaS landing page",
        "B2B landing page design",
        "landing page UX",
        "conversion rate optimization",
        "product messaging",
      ],
    },
    body: [
      p(
        "A strong SaaS landing page helps a visitor decide whether a product deserves a closer look. It does not need to explain every feature in the first screen or use a dramatic promise to force a click. Good SaaS landing page design brings together useful messaging, clear product evidence, and a next step that suits the visitor’s level of interest. The page should answer basic questions quickly and make deeper detail easy to explore.",
      ),
      h2("Choose one audience and one useful promise"),
      p(
        "Start by naming the person the page is for and the problem they are trying to solve. A vague message such as “Work better, faster” could describe almost any tool. A clearer promise says which team the product supports and what task it helps them handle. The visitor can then decide whether the page is relevant. Specific language does not need to be clever; it needs to help the right person recognize a useful fit.",
      ),
      p(
        "A page can speak to more than one audience, but each message needs a clear place. If a product serves managers, analysts, and developers, one broad headline may not answer all their questions. Show a shared benefit at the top, then use sections or paths to help each group find the workflow that matters to them. Avoid writing a list of features and hoping visitors will work out which one solves their problem.",
      ),
      quote("Make the next decision easier before asking for the click."),
      h2("Build the page around visitor questions"),
      p(
        "A useful page order follows what a person needs to understand: what the product does, how it fits a real workflow, what evidence supports the promise, what it costs or requires, and what to do next. Each section should add something new. Repeating the same benefit in different language takes space away from details that could help a visitor decide. Use headings that make the page easy to scan and helpful even when someone reads only the beginning of each section.",
      ),
      p(
        "Think about the page as a path, not a stack of interchangeable cards. Put the most important information near the point where it can answer a question. A visitor who wants to understand the workflow may need a product example before a long feature list. Someone checking fit may need integrations, privacy information, or pricing. Organize the content so the page feels complete without forcing every person to follow the same route.",
      ),
      h2("Show the product doing useful work"),
      p(
        "Screenshots and diagrams earn their space when they make the product easier to understand. Show a real sequence or a clear result rather than a decorative interface that could belong to any service. Annotate a screen only where the note helps the visitor notice a relevant detail. Keep the text large enough to read, and make sure every visual example matches the product people can actually use. A truthful preview gives a stronger basis for trust than a polished but empty mockup.",
      ),
      p(
        "If you cannot show a real product screen yet, explain that the visual is a concept or use a simple diagram that describes the idea honestly. Do not invent customers, adoption statistics, or performance outcomes to make an early product feel established. Useful proof can include a transparent feature walkthrough, documented security details, a working demo, or a clear explanation of what is still in development. Visitors can make better choices when the evidence has context.",
      ),
      h2("Use proof that fits the claim"),
      p(
        "Match each claim with evidence that can support it. A claim about saving time needs a credible explanation of the steps the product removes or improves. A claim about privacy should link to clear practices, not only a badge. A quote should come from a real person who approved its use and should not be edited into a promise they did not make. When proof is unavailable, narrow the claim rather than stretching an assumption into a fact.",
      ),
      p(
        "The best proof is often close to the question it answers. Place a product example near the feature it demonstrates, and explain the context around a customer story or metric. Do not make visitors search through a press page to find basic details. Evidence helps most when it is specific, verifiable, and easy to understand. It can also show where the product is not a fit, which saves time for both the visitor and the team.",
      ),
      h2("Make a call to action feel fair"),
      p(
        "A call to action should say what happens next. “Book a demo” is clear when the visitor will meet a product specialist. “Start free” is clear when it opens a trial without a surprise charge. If a button only opens another information page, label it accordingly. Do not create urgency with a countdown that resets or make a visitor share personal information before they can understand the offer. Conversion design should support a useful decision, not trap someone in a funnel.",
      ),
      p(
        "Offer different next steps when visitors have different levels of readiness. A first-time visitor might want a short walkthrough, while a team comparing tools may need pricing or a security page. Keep the main action easy to find and let secondary actions remain visually quieter. The page can still lead people forward without repeating the same large button after every paragraph. A calm interface can be persuasive because it respects attention and makes choices easier to compare.",
      ),
      h2("Keep the landing page accessible and fast"),
      p(
        "Readable type, clear contrast, meaningful image descriptions, keyboard access, and responsive layouts are part of conversion quality. If a person cannot read the headline or complete the form, the page is not doing its job. Use motion carefully, avoid distracting automatic video, and test every action on a phone. A page also needs to load reliably. Large images, third-party scripts, and heavy animations can make an otherwise thoughtful experience feel slow.",
      ),
      linkedP(
        "For the search fundamentals that support a clear page, use Google’s ",
        externalLink(
          "SEO Starter Guide",
          "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        ),
        ". For usability, the ",
        externalLink(
          "Nielsen Norman Group usability heuristics",
          "https://www.nngroup.com/articles/ten-usability-heuristics/",
        ),
        " offer practical prompts about feedback, consistency, and user control. Neither resource guarantees rankings or sales; both can help teams make the page more understandable.",
      ),
      h2("Measure the decision, not just the button"),
      p(
        "A click can be a useful signal, but it does not tell the whole story. Look at whether visitors continue to a relevant demo, understand the offer, complete the next step, and find the details they expected. Pair analytics with short conversations or support questions when possible. If people click and then leave because the pricing is unclear, a higher button click rate did not fix the page. Measure enough of the journey to learn where understanding breaks down.",
      ),
      p(
        "When testing a revision, change one meaningful thing at a time and record what you expected to learn. Do not declare a winner from a tiny sample or a brief fluctuation. Check that the experience remains clear on mobile, with a keyboard, and with assistive technology. Keep the design accessible while learning about conversion. Sustainable performance comes from making the offer fit the person, not from adding pressure until more people click.",
      ),
      list(
        "State who the product serves and what problem it helps with.",
        "Show a product workflow that visitors can understand.",
        "Match each important claim with relevant evidence.",
        "Explain what happens after each call to action.",
        "Make the page readable, keyboard accessible, and responsive.",
        "Review the full visitor journey, not only button clicks.",
      ),
      h2("Quick reference: a landing page that earns attention"),
      columns(
        {
          title: "Help people understand",
          text: "Use the first sections to connect the audience, the problem, and the product without a wall of jargon.",
          bullets: ["One clear headline.", "A legible product example."],
        },
        {
          title: "Help people decide",
          text: "Add honest evidence, useful details, and a next action that reflects what the visitor already knows.",
          bullets: ["Proof with context.", "A fair, descriptive CTA."],
        },
      ),
      tableBlock(
        "SaaS landing page design: section-by-section checklist",
        ["Page section", "Purpose", "Avoid"],
        [
          ["Hero", "Explain audience and value", "Vague superlatives"],
          [
            "Product story",
            "Show a useful workflow",
            "Decorative empty screens",
          ],
          [
            "Proof",
            "Support claims with evidence",
            "Invented metrics or quotes",
          ],
          [
            "Call to action",
            "Describe the next step",
            "Hidden terms or false urgency",
          ],
        ],
      ),
      linkedP(
        "For more on product storytelling, read ",
        internalLink(
          "the practical SaaS website design guide",
          "/journal/a-saas-website-should-explain-one-thing-at-a-time",
        ),
        " and ",
        internalLink(
          "the article on product photography",
          "/journal/the-product-photo-starts-before-the-shutter",
        ),
        ". Both support the same idea: give the visitor enough clear information to make a confident next decision.",
      ),
    ],
  },
  {
    slug: "core-web-vitals-website-speed-seo",
    title: "Core Web Vitals for Designers: Improve Speed and SEO",
    excerpt:
      "A designer-friendly guide to Core Web Vitals optimization, image performance, layout stability, interaction speed, and practical website improvements.",
    category: "Web Performance",
    coverStyle: "motion",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    status: "published",
    seo: {
      title: "Core Web Vitals: Website Speed and SEO Guide",
      description:
        "Understand Core Web Vitals and improve website speed with practical image, layout, interaction, and testing steps for a better user experience.",
      primaryKeyword: "Core Web Vitals optimization",
      secondaryKeywords: [
        "improve website speed",
        "LCP INP CLS",
        "web performance SEO",
        "website performance checklist",
        "page experience",
      ],
    },
    body: [
      p(
        "A page can look beautiful in a design file and still feel slow or jumpy on a real phone. Core Web Vitals give teams a shared way to discuss parts of that experience: how quickly the main content appears, how soon the page responds to interaction, and whether the layout stays stable. They are not a magic SEO switch, and one lab score cannot explain everything. They are useful signals for finding friction people can actually feel.",
      ),
      h2("Understand the three user-facing signals"),
      p(
        "Largest Contentful Paint, or LCP, describes when the largest visible content element has loaded. It often points teams toward a slow hero image, delayed text, or a server response that makes the first screen feel empty. Interaction to Next Paint, or INP, looks at how responsive the page feels across interactions. Cumulative Layout Shift, or CLS, measures unexpected movement that can make a person lose their place or tap the wrong control.",
      ),
      p(
        "Each metric describes a different kind of friction, so do not fix them all with one generic optimization. A slow first image needs a different response from a button that waits on too much JavaScript. A page that jumps as ads or fonts load needs stable space and better asset handling. Start by identifying the real symptom, then use a measurement tool and a real device to confirm what a person experiences.",
      ),
      quote("Performance is part of how a design feels."),
      h2("Treat performance as part of the design brief"),
      p(
        "A performance budget is a simple agreement about how much weight a page can carry. It can include approximate image sizes, the number of third-party scripts, and which effects are important enough to keep. The budget does not need to be perfect on the first day. Its value is that it makes trade-offs visible before a page accumulates heavy media, tracking tools, and decorative code that nobody is willing to remove.",
      ),
      p(
        "Discuss those trade-offs while a feature is being planned. A video may add useful context, or it may be a large file that pushes the main message below the fold. A font may support the brand, but several weights can add bytes and delay text. A script may provide a necessary service, but it may also slow interaction. Designers can help teams decide which details create enough user value to justify the cost.",
      ),
      h2("Make images work hard without weighing pages down"),
      p(
        "Images are often among the largest files on a visual website. Choose an appropriate format, export a useful size, and avoid sending a huge desktop image to a small phone. Provide responsive variants so the browser can select what fits. Compress carefully and compare the result at actual display size; an image that is technically smaller but visibly damaged is not a useful optimization. Keep important details sharp while removing data the page does not need.",
      ),
      p(
        "Give the main image special attention because it can influence the first impression and LCP. Do not lazy-load an image that needs to appear immediately above the fold. At the same time, defer images that are far below the first screen until they are close to view. Declare image dimensions or a stable aspect ratio so the layout has room before the file arrives. These choices protect speed and reduce unexpected movement together.",
      ),
      h2("Keep layouts stable as content arrives"),
      p(
        "A page shifts when the browser has to guess how much space a late-loading element will need. Reserve space for images, video, embeds, and advertising units. Choose a fallback font with similar proportions when custom fonts load, and avoid inserting a banner above content after a person has begun to read. If a component must appear later, consider placing it in a location where it will not push important content out of the way.",
      ),
      p(
        "Stability is a design concern because movement changes where the person is looking and what they may touch. A button that shifts at the last moment can lead to a mistake. A headline that reflows after a font swap can change the page rhythm. Test with slower connections and mobile devices, not only a fast desktop connection. The useful question is not just “Did the page load?” but “Did it stay where the person expected while it loaded?”",
      ),
      h2("Make interactions respond without blocking"),
      p(
        "A tap should produce a clear response. Long tasks on the main thread can make a page ignore input while it is busy. Keep interactive code focused, defer scripts that are not needed immediately, and avoid shipping large libraries for one small effect. If an action takes time, show that it started and prevent repeated taps only when necessary. Feedback makes a wait easier to understand, but it does not excuse a delay that could be removed.",
      ),
      p(
        "Third-party scripts deserve regular review. Analytics, chat widgets, ad tools, and embedded media can each add work, and their combined cost may be larger than expected. Load them only where the experience needs them, remove services that are no longer used, and check consent requirements for the audience. A smaller set of reliable tools is easier to maintain and often easier to explain to people who visit the site.",
      ),
      h2("Measure field experience and lab results"),
      p(
        "Lab tools run controlled tests that help reproduce a problem. Field data reflects how pages perform for real visitors across a broader mix of devices and connections. Both views are useful. A lab report can point to a large image or blocking script; field data can show whether the issue appears for actual users. Do not treat a single test as a permanent grade. Recheck after meaningful changes and look for patterns rather than chasing every small score fluctuation.",
      ),
      linkedP(
        "Google explains the purpose and current definitions of ",
        externalLink(
          "Core Web Vitals",
          "https://developers.google.com/search/docs/appearance/core-web-vitals",
        ),
        ". The ",
        externalLink(
          "web.dev performance guide",
          "https://web.dev/articles/vitals",
        ),
        " connects the metrics with practical ways to investigate them. Metric definitions and tools can evolve, so check the current documentation when a project begins instead of relying on an old screenshot or remembered threshold.",
      ),
      h2("Prioritize fixes by user impact"),
      p(
        "A long report can make every issue look equally urgent. Start with a page people rely on and a problem that affects the task. Does the primary image delay the main content? Does a menu hesitate on common devices? Does a late banner move the checkout button? Fix the largest meaningful issue, then measure again. This approach helps teams avoid spending a week polishing an insignificant test detail while a larger experience problem remains.",
      ),
      p(
        "Performance work is shared work. Designers can reduce unnecessary variants and motion. Writers can shorten content that repeats itself. Developers can improve loading strategy and code. Product owners can question scripts that do not support a real need. When everyone sees the same user impact, optimization becomes part of making the product better rather than a technical clean-up assigned to one person at the end.",
      ),
      list(
        "Find the largest content element and check its loading path.",
        "Serve responsive images with stable dimensions.",
        "Reserve space for late-loading media and embeds.",
        "Review scripts that delay common interactions.",
        "Test on a phone and a slower connection.",
        "Compare field and lab data after focused changes.",
      ),
      h2("Quick reference: performance choices for designers"),
      columns(
        {
          title: "Design before build",
          text: "Make media and motion decisions with their likely page cost in mind, and agree which assets must load first.",
          bullets: [
            "Set image dimensions.",
            "Keep above-fold media purposeful.",
          ],
        },
        {
          title: "Review after build",
          text: "Test the actual page on common devices and fix issues that interfere with reading, tapping, or staying oriented.",
          bullets: [
            "Check shifts and tap response.",
            "Retest after each focused change.",
          ],
        },
      ),
      tableBlock(
        "Core Web Vitals: symptom-to-action reference",
        ["Signal", "What a visitor may notice", "First design-aware check"],
        [
          [
            "LCP",
            "Main content appears late",
            "Review hero media and server response",
          ],
          [
            "INP",
            "Tap or key response feels delayed",
            "Inspect scripts and long tasks",
          ],
          [
            "CLS",
            "Content moves unexpectedly",
            "Reserve space for media and embeds",
          ],
        ],
      ),
      linkedP(
        "For better image decisions, revisit ",
        internalLink(
          "the product photography guide",
          "/journal/the-product-photo-starts-before-the-shutter",
        ),
        ". For the experience around those assets, read ",
        internalLink(
          "the user-centered UI/UX guide",
          "/journal/start-with-the-moment-not-the-screen",
        ),
        ". A fast page is not merely a score. It is a calmer way for someone to reach the thing they came to do.",
      ),
    ],
  },
  {
    slug: "designer-portfolio-website-design-seo-guide",
    title: "Designer Portfolio Website: Build a Site That Gets Found",
    excerpt:
      "Plan a designer portfolio website with focused case studies, clear positioning, useful SEO, accessible visuals, and a simple path from discovery to contact.",
    category: "Portfolio & SEO",
    coverStyle: "photography",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    status: "published",
    seo: {
      title: "Designer Portfolio Website: Design and SEO Guide",
      description:
        "Build a designer portfolio website with clear positioning, honest case studies, search-friendly pages, accessible visuals, and a useful contact path.",
      primaryKeyword: "designer portfolio website",
      secondaryKeywords: [
        "portfolio website design",
        "creative portfolio SEO",
        "personal branding for designers",
        "web design portfolio",
        "designer website examples",
      ],
    },
    body: [
      p(
        "A designer portfolio website has two jobs: help the right people understand your work, and help them find a sensible way to continue the conversation. It does not need a dozen animations or a page for every exercise. A focused portfolio makes the designer’s point of view clear, shows what they contributed, and gives each project enough context to be understood. Search can help people discover that work, but clarity is what makes them stay.",
      ),
      h2("Choose a clear position before adding more pages"),
      p(
        "Start with a sentence that explains who you are, what kind of problems you help with, and what medium or discipline you work in. Avoid trying to be everything to everyone. A clear position makes the homepage headline, project selection, and contact route easier to shape. If your practice is broad, show how the different skills connect. A simple through-line can help visitors understand why product design, photography, and motion belong in the same portfolio.",
      ),
      p(
        "Use the language your intended audience understands. A recruiter may search for a specific role; a small business owner may search for a type of outcome. You can use both precise service terms and a human introduction without stuffing the page with repeated phrases. A person should be able to describe your focus after a quick scan. If the main message needs a long explanation, decide what can move to an About page or a detailed project story.",
      ),
      quote(
        "A useful portfolio does not show everything; it makes the right work easy to see.",
      ),
      h2("Select projects for evidence, not volume"),
      p(
        "Choose projects that demonstrate the kinds of decisions you want to make again. A small set of well-explained examples is often stronger than a long archive of screenshots. Each case study should tell a clear story: the context, the real problem, your role, the important choices, and what happened. If an outcome is not measured or cannot be shared, say so. Never invent client results to make a portfolio feel more successful than the work can support.",
      ),
      p(
        "Be specific about what you personally did. Teams can share credit while still making individual responsibilities clear. If an exercise is self-initiated, label it as a concept. If the brief or business is fictional, say that near the project title and in the project explanation. Visitors appreciate context because it helps them evaluate the work fairly. Honest boundaries are more professional than implying that a speculative concept was shipped for a real client.",
      ),
      h2("Write case studies for people who skim"),
      p(
        "Most visitors will not read every word on the first pass. Use a direct title, a short summary, clear headings, and visuals that support a specific point. A reader should be able to scan the role, deliverables, and outcome before choosing to read the full story. Keep paragraphs focused and explain technical terms when they matter. Each image should show a meaningful stage or decision, not repeat the same screen with a new crop.",
      ),
      p(
        "The visual sequence can guide the story. Begin with the most useful result or the central design question, then show how the work developed. Add captions that explain what changed and why. Do not use tiny text in images as a substitute for accessible page copy. A project story should work for someone who only reads the headings and for someone who wants to understand the reasoning in more depth.",
      ),
      h2("Make the site search-friendly without writing for robots"),
      p(
        "Give every important page a distinct title and a short description that says what a visitor will find. Use one clear page heading and organize supporting content under meaningful section headings. Link between related projects, articles, and services using descriptive words. Search engines can use these signals to understand a page, and people use them to decide whether a result is relevant. Repeating the same keyword in every heading does not make the portfolio more useful.",
      ),
      p(
        "Image descriptions should explain what an informative visual shows in the context of the page. Decorative shapes can use empty alternative text so they do not create noise. Use readable URLs, a sitemap, and a robots file that points to the correct production domain. Keep canonical URLs consistent, especially when a site can be reached through more than one hostname. Search visibility comes from clear, accessible content and reliable technical setup working together.",
      ),
      linkedP(
        "Google’s ",
        externalLink(
          "SEO Starter Guide",
          "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        ),
        " explains practical search fundamentals, while its documentation on ",
        externalLink(
          "profile page structured data",
          "https://developers.google.com/search/docs/appearance/structured-data/profile-page",
        ),
        " can help when the page genuinely describes a person or organization. Use structured data that matches visible content; it is not a shortcut to a rich result or a higher ranking.",
      ),
      h2("Keep the path to contact simple"),
      p(
        "A visitor should not need to hunt for your email or guess what happens after a form is sent. Put a clear contact link where it is easy to find, ask only for information that helps start the conversation, and confirm honestly whether a submission was delivered. If you prefer a direct email, show the real address and make it usable. Do not publish an empty social profile or a broken form just to make the footer look complete.",
      ),
      p(
        "A useful contact page can set expectations without turning into a sales script. Say what kinds of projects you are open to, what information helps you respond, and what a person can expect after sending a note. If your availability changes, update the page. When a site does not yet have a working delivery service, make that clear and provide another real contact method rather than implying that a message has been sent.",
      ),
      h2("Make the work comfortable to explore"),
      p(
        "A portfolio is a reading experience as well as a visual one. Use sufficient contrast, readable type, keyboard-visible focus, and layouts that adapt to a phone. Keep animation purposeful and respect reduced-motion settings. Provide captions or explanations when a project video carries important information. Optimize images so the work loads quickly, and keep the most important content available even if a decorative effect fails.",
      ),
      p(
        "Check the portfolio from the perspective of someone who has never met you. Can they tell what you do? Do they understand which work is real and which is a concept? Is your role clear? Can they reach the contact route with a keyboard? Does the page remain understandable on a narrow screen? Ask a few people outside your immediate design circle to review it. Their questions can reveal assumptions that felt obvious while you were building the site.",
      ),
      h2("Maintain the portfolio as your work changes"),
      p(
        "A portfolio is not finished once the site goes live. Remove projects that no longer represent your practice, refresh links, and make sure old information is still accurate. Review search results and site analytics for useful patterns, but do not change the whole portfolio because one metric moved. Update a case study when there is a real new outcome or a clearer explanation. A small, honest update is more useful than an archive full of outdated promises.",
      ),
      list(
        "State your role and the kind of work you want to do.",
        "Select a focused set of relevant projects.",
        "Label concepts, collaborations, and unpublished work honestly.",
        "Give each page a distinct title, description, and heading structure.",
        "Use useful image descriptions and a responsive, accessible layout.",
        "Check that contact and social links really work.",
      ),
      h2("Quick reference: build trust from the first screen"),
      columns(
        {
          title: "Help people understand you",
          text: "Use a direct introduction, strong project selection, and concise case studies to show the choices behind the work.",
          bullets: ["Lead with your focus.", "Make your role explicit."],
        },
        {
          title: "Help people discover you",
          text: "Make every page technically clear, link useful related content, and keep the site comfortable to read and explore.",
          bullets: [
            "Use accurate page metadata.",
            "Keep links and sitemap current.",
          ],
        },
      ),
      tableBlock(
        "Designer portfolio website: launch review",
        ["Area", "Check", "Why it matters"],
        [
          [
            "Positioning",
            "Can a visitor summarize your focus?",
            "Makes the right work relevant",
          ],
          [
            "Projects",
            "Are roles and outcomes accurate?",
            "Builds fair, durable trust",
          ],
          [
            "Search",
            "Do titles and links describe each page?",
            "Improves discovery and scanning",
          ],
          [
            "Contact",
            "Can someone reach you and get a real response?",
            "Turns interest into a next step",
          ],
        ],
      ),
      linkedP(
        "For examples of thoughtful project explanation, read ",
        internalLink(
          "the UI/UX design guide",
          "/journal/start-with-the-moment-not-the-screen",
        ),
        " and ",
        internalLink(
          "the SaaS website design guide",
          "/journal/a-saas-website-should-explain-one-thing-at-a-time",
        ),
        ". A well-made portfolio is a clear introduction: specific about your strengths, honest about the evidence, and easy to continue from.",
      ),
    ],
  },
];
