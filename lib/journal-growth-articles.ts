import type {
  JournalArticle,
  JournalBlock,
  JournalColumn,
  JournalDiagramStep,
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
const diagram = (
  title: string,
  description: string,
  steps: JournalDiagramStep[],
): JournalBlock => ({ type: "diagram", title, description, steps });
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

export const growthJournalEntries: JournalArticle[] = [
  {
    slug: "content-marketing-strategy-practical-guide",
    title: "Content Marketing Strategy: A Practical Plan That Works",
    excerpt:
      "Learn how to build a useful content marketing strategy: choose an audience, answer real questions, plan a steady workflow, link pages, and measure what helps.",
    category: "Creative Process",
    coverStyle: "saas",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    status: "published",
    seo: {
      title: "Content Marketing Strategy: A Practical Planning Guide",
      description:
        "Build a practical content marketing strategy with audience research, search intent, useful briefs, an editorial calendar, internal links, and simple measurement.",
      primaryKeyword: "content marketing strategy",
      secondaryKeywords: [
        "content marketing plan",
        "content strategy framework",
        "SEO content strategy",
        "editorial calendar planning",
        "content marketing for small business",
      ],
    },
    body: [
      p(
        "A content marketing strategy is a clear plan for making and sharing useful information with a specific audience. It is more than a list of blog ideas or a calendar full of publishing dates. A good plan connects what people want to learn with what a business can explain well, then gives the team a realistic way to create, improve, and share that information. This guide turns the process into simple steps that a small team can keep using.",
      ),
      h2("Begin with a useful business goal"),
      p(
        "Before you choose a topic, decide what the content should help the business do. A goal might be helping new customers understand a service, supporting existing customers after purchase, or helping qualified visitors compare options. Keep the goal specific enough to guide decisions. “Get more traffic” is hard to act on by itself. “Help first-time visitors understand which service fits their situation” gives the team a clearer reason to choose one article over another.",
      ),
      p(
        "Connect the content goal with an audience need. If an article only serves the business, it may read like an advertisement. If it answers a real question and helps a reader make progress, it can support both the reader and the business. Write down the audience, the task they are trying to complete, and the next useful step. This short brief makes it easier to reject topics that sound popular but do not fit the people the business can genuinely help.",
      ),
      quote(
        "Useful content begins with a person’s question, not a publishing date.",
      ),
      h2("Understand who you are helping"),
      p(
        "You do not need a complicated persona deck to understand your audience. Start with questions that people already ask: sales calls, support messages, search queries, product reviews, and conversations with staff can reveal where people feel unsure. Look for repeated language. If several people ask what happens after a service begins, that question may deserve a clear page or guide. Keep personal details private and use research to understand needs, not to invent a fictional customer profile.",
      ),
      p(
        "Different people may search for the same topic for different reasons. One reader may need a quick definition, while another is ready to compare providers. Think about what a person wants to do after reading. A helpful content plan can include introductory guides, detailed how-to articles, comparison pages, and practical next steps. The format should match the question. A long essay is not automatically better than a short checklist if the reader needs a direct answer.",
      ),
      h2("Choose topics by usefulness and fit"),
      p(
        "A topic is useful when it answers a question the intended reader cares about and the publisher can answer with knowledge, experience, or reliable sources. It should also connect naturally to the service or product without turning every paragraph into a sales pitch. Make a list of real questions, group related ideas, then prioritize the ones that are timely, important, and possible to answer well. A small set of strong topics is easier to maintain than a huge list nobody can finish.",
      ),
      p(
        "Search terms can help you understand how people describe a topic, but keyword tools do not decide whether an article is worth publishing. Look at the intent behind the phrase. Someone searching “how to plan a content calendar” likely wants a process or example, while someone searching “content marketing agency” may be comparing services. Make the page satisfy the reader’s likely task first. Include the words they use naturally, but do not repeat a phrase where it makes the writing less clear.",
      ),
      linkedP(
        "Google’s ",
        externalLink(
          "people-first content guidance",
          "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        ),
        " is a useful reminder to make pages for readers rather than to manufacture search traffic. Its ",
        externalLink(
          "SEO Starter Guide",
          "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        ),
        " explains search basics in practical terms. Search visibility is never guaranteed, so use these resources to improve clarity and usefulness—not as a promise of rankings.",
      ),
      h2("Build a small set of content pillars"),
      p(
        "Content pillars are broad themes that help a team organize related topics. A home renovation business might create themes around planning, materials, budgeting, and maintenance. A software company might cover getting started, daily workflows, integrations, and security. The themes should reflect what the audience needs and what the team can explain responsibly. They help a reader explore related information and help the publisher notice where the site has a useful answer—and where it still has a gap.",
      ),
      p(
        "A topic cluster is a group of related pages that cover a subject from different angles. One central guide might introduce a topic, while supporting articles answer narrower questions. Link between those pages where the connection genuinely helps. Avoid making every page point to every other page, because that creates clutter rather than a useful path. A good cluster gives someone a clear next step when they want more detail and lets them stop when they already have their answer.",
      ),
      h2("Pick the right format for the job"),
      p(
        "A clear answer can take many forms. A how-to guide works well when people need a sequence. A checklist helps someone review a task. A comparison table can make differences easier to scan. A short video may demonstrate a physical process better than several paragraphs. Choose a format because it makes the information easier to use, not because a trend says every brand needs the same video style. Make sure the team can produce and maintain the format to a useful standard.",
      ),
      p(
        "Some topics need more than one format. A detailed article may explain the reasoning, while a downloadable worksheet helps someone apply it. A short summary can help a reader decide whether to explore the full guide. Reuse should preserve the meaning and context. Cutting a sentence into a social post can make it sound stronger than the original evidence supports. Review each adaptation as its own piece of communication, not as an automatic copy-and-paste job.",
      ),
      h2("Write a content brief before production"),
      p(
        "A brief keeps the writer, editor, designer, and subject expert focused on the same task. It can be one page. Include the intended audience, the question to answer, the primary topic phrase, the search intent, the evidence or expert input needed, the internal pages to connect, and the next step a reader may want. Add a note about what the piece should not claim. This simple boundary is especially helpful when a topic touches money, health, safety, or legal decisions.",
      ),
      p(
        "Do not use a brief to force every article into an identical template. It is a guide to purpose, not a form that replaces editorial judgment. A piece can change shape when interviews or research reveal a better angle. Record why the change was made so later reviewers understand the decision. Useful content takes clear thinking, not only efficient production. A brief supports that thinking by keeping the goal visible while people work through the details.",
      ),
      h2("Make the writing easy to scan and trust"),
      p(
        "Readers often scan a page before deciding where to slow down. Use a direct title, a clear opening, descriptive subheadings, short paragraphs, and bullets when a list is genuinely easier to follow. Explain terms that may be unfamiliar. Add a table when it helps compare choices, not just to make the page look structured. Put the answer near the question and make supporting evidence easy to inspect. Plain English is a sign of care, not a lack of expertise.",
      ),
      p(
        "Trust comes from accuracy and context. Name who wrote or reviewed the content where it helps the reader. Use reliable sources for factual claims and link to the original source when possible. Update an article when guidance changes. Do not invent an expert quote, a customer result, or an experience the author did not have. If a detail is uncertain, explain the uncertainty or leave it out. Honest limits help a reader judge how to use the information.",
      ),
      h2("Publish, share, and connect the next step"),
      p(
        "Publishing is not the final stage of a content plan. Make sure the page has a descriptive title, a concise meta description, a useful URL, and clear internal links. Link to related pages where the next step makes sense, using words that tell the reader what they will find. A link that says “read more” everywhere is harder to understand than one that says “compare the SaaS landing page structure.” Good internal linking helps people explore and helps search engines understand how pages relate.",
      ),
      p(
        "Share the piece in places where the audience already looks for information. A relevant email, a team resource, or a community discussion may be more useful than posting the same promotional line on every platform. Add a short explanation of why the content may help. If a colleague answers customer questions, share the guide with them as a resource rather than as a script. Distribution works best when it fits the conversation and respects the reader’s time.",
      ),
      linkedP(
        "For a related view of how a web page explains a product, read ",
        internalLink(
          "the SaaS website design guide",
          "/journal/a-saas-website-should-explain-one-thing-at-a-time",
        ),
        ". For ideas about site structure and discovery, see ",
        internalLink(
          "the designer portfolio and SEO guide",
          "/journal/designer-portfolio-website-design-seo-guide",
        ),
        ". Strong content and a clear site work together: one gives people a useful answer, and the other helps them find their way around.",
      ),
      h2("Measure whether the content helps"),
      p(
        "Choose measures that connect to the goal. Search impressions or visits can show whether a page is being discovered, but they do not prove the page answered a question. Time on page is only one clue and can be misleading. Look at whether readers continue to a relevant resource, use a tool, complete a task, or ask a better-informed question. Review comments and support requests for signs of confusion. Use numbers as signals to investigate, not as a complete description of a person’s experience.",
      ),
      p(
        "Set a review date that gives the page time to be found and used. Compare similar periods when possible and note changes to the page, season, and promotion. If traffic is low, check technical access and relevance before adding more keywords. If people arrive but do not understand the answer, improve the structure or the explanation. A useful measurement routine is small enough to repeat and connected to a real choice about what to improve next.",
      ),
      h2("Keep a content plan small enough to maintain"),
      p(
        "A realistic publishing rhythm is better than an ambitious calendar that becomes outdated after two weeks. Start with one or two important pieces, establish an editing and approval process, and learn how long accurate work actually takes. Make one person responsible for keeping the schedule current, but invite subject experts into the parts that need their knowledge. Leave space for updates and timely topics. A calendar should help a team make decisions; it should not create pressure to publish something weak simply because a date arrived.",
      ),
      list(
        "Write the audience need and business goal in one sentence.",
        "Choose topics the team can answer accurately and usefully.",
        "Match each page to the reader’s likely intent.",
        "Use briefs, sources, internal links, and clear next steps.",
        "Measure learning and task progress, not only page views.",
        "Review older content when facts, products, or policies change.",
      ),
      h2("Quick reference: move from question to improvement"),
      diagram(
        "A simple content strategy cycle",
        "Each step helps the team answer a real need, publish with care, and learn what to improve next.",
        [
          { title: "Set a clear goal", detail: "Support a useful reader task" },
          { title: "Pick one question", detail: "Match intent, not a trend" },
          {
            title: "Publish a helpful answer",
            detail: "Use a clear, useful format",
          },
          { title: "Review and improve", detail: "Learn from real evidence" },
        ],
      ),
      columns(
        {
          title: "Plan with purpose",
          text: "Choose a real audience need and make the intended result clear before production begins.",
          bullets: ["One audience question.", "One honest content goal."],
        },
        {
          title: "Improve with care",
          text: "Review how the page performs, update weak information, and keep the next step relevant to the reader.",
          bullets: [
            "Check evidence and dates.",
            "Fix a real point of friction.",
          ],
        },
      ),
      tableBlock(
        "Content marketing plan: from idea to review",
        ["Stage", "Useful question", "Practical output"],
        [
          ["Audience", "Who needs this answer?", "A clear reader need"],
          ["Topic", "What do they want to know?", "A focused brief"],
          [
            "Create",
            "What format makes it easiest?",
            "An accurate, scannable page",
          ],
          [
            "Share",
            "Where will readers find it?",
            "Relevant distribution and links",
          ],
          [
            "Review",
            "What should improve next?",
            "A small, evidence-led update",
          ],
        ],
      ),
      linkedP(
        "Content should help people move forward, not merely fill a calendar. Explore ",
        internalLink(
          "the practical SaaS website guide",
          "/journal/a-saas-website-should-explain-one-thing-at-a-time",
        ),
        " and ",
        internalLink(
          "the Core Web Vitals guide",
          "/journal/core-web-vitals-website-speed-seo",
        ),
        " for related lessons about clear pages and a comfortable reading experience. A useful content marketing strategy is a repeatable way to listen, explain, and improve—not a promise of instant traffic.",
      ),
    ],
  },
  {
    slug: "ux-writing-guide-clear-forms-microcopy",
    title: "UX Writing Guide: Clear Buttons, Forms, and Error Messages",
    excerpt:
      "Learn practical UX writing for product interfaces: choose clear labels, write helpful instructions, make error messages useful, and support accessible forms.",
    category: "UI/UX Design",
    coverStyle: "ux",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    status: "published",
    seo: {
      title: "UX Writing Guide: Clear UI Copy, Forms, and Errors",
      description:
        "A practical UX writing guide for clear buttons, form labels, instructions, error messages, confirmation text, and accessible product interfaces.",
      primaryKeyword: "UX writing",
      secondaryKeywords: [
        "UX microcopy",
        "UI writing guide",
        "form error messages",
        "accessible form design",
        "content design for digital products",
      ],
    },
    body: [
      p(
        "UX writing is the words people read while they use a website, app, or digital product. It includes button labels, field instructions, confirmation messages, error text, and navigation. These small pieces may be brief, but they can decide whether someone knows what to do next. Good UX writing uses plain language, explains the action, and respects the reader’s context. It is part of interface design, not decoration added after the screen is complete.",
      ),
      h2("Begin with the person and the task"),
      p(
        "Before writing a button or a hint, name the task the person is trying to finish. Someone adding a payment method may want to know whether it will be charged now. Someone sending a form may want to know what happens after they press the button. The same control can need different words in different situations. Write for the moment, not for an internal feature name that makes sense only to the product team.",
      ),
      p(
        "Ask what the person already knows and what they still need. Use research, support questions, usability tests, and direct observation to learn where people hesitate. If a participant asks, “Will this delete the whole account?” a small label may need more context. Avoid blaming the user for not understanding a design. Their confusion is a clue that the interface should explain the next step more clearly.",
      ),
      quote("Clear interface copy gives people a next step they can trust."),
      h2("Write labels that describe the action"),
      p(
        "Use labels that say what will happen. “Save changes,” “Send message,” and “Download invoice” tell a person more than “OK,” “Go,” or “Submit.” The best label is short, but short does not mean vague. If a button starts a payment, creates a public post, or permanently removes information, make that result clear before the person activates it. Direct wording helps people choose and reduces surprises after the action.",
      ),
      p(
        "Keep labels consistent when the action is the same, but do not force the same word onto actions with different results. “Continue” can work when a person is moving through a known sequence; it is less useful when the destination is unclear. If a link opens a new location or starts a download, make that clear when it matters. Use sentence case, familiar words, and enough context to help someone scan without reading the whole page.",
      ),
      h2("Give forms clear labels and useful instructions"),
      p(
        "Every input needs a visible label that stays available after a person starts typing. Placeholder text can offer a short example, but it should not replace the label because it disappears and may have low contrast. Put instructions close to the field they explain. If a date must use a certain format, show a clear example. If a field is optional, say so. Explain why sensitive details are requested when a person may reasonably wonder about them.",
      ),
      p(
        "Ask only for information the product needs at that moment. A long form can make a simple task feel risky or tiring. Group related fields and divide a longer process into sensible steps. If the person can save and return later, say how. If information will be shared or used in a particular way, provide a direct explanation and a link to the relevant privacy detail. Clear copy helps the person decide whether to continue with confidence.",
      ),
      linkedP(
        "The W3C’s practical ",
        externalLink(
          "forms tutorial",
          "https://www.w3.org/WAI/tutorials/forms/",
        ),
        " covers labels, instructions, and form structure. Its ",
        externalLink(
          "form notifications guidance",
          "https://www.w3.org/WAI/tutorials/forms/notifications/",
        ),
        " is especially useful when planning errors and confirmations. Use the guidance alongside real testing, because the right wording depends on the task and the people completing it.",
      ),
      h2("Make error messages useful"),
      p(
        "An error message should explain what happened and how to fix it. “Something went wrong” gives little help. “Enter a valid email address, such as name@example.com” tells the person where the issue is and what kind of input is needed. Keep the message close to the field, preserve correct information, and point to the next action. Do not rely on red color alone; pair it with text and a clear visual indicator.",
      ),
      p(
        "Use a respectful tone. “You entered the wrong information” blames the person, while “Check the date format and try again” focuses on recovery. If the system cannot confirm a field because a service is unavailable, do not tell the person their answer is invalid. Explain what is known and offer a reasonable option, such as retrying or saving the form. Accurate language helps people trust the product even when something goes wrong.",
      ),
      p(
        "Some errors affect one field; others block a whole submission. For a longer form, show a short summary at the top and connect each item to the field that needs attention. Move keyboard focus to the summary when appropriate, but do not make people lose their place. Tell them whether the form was saved or sent. Good recovery copy lowers stress by making the problem and the next step visible.",
      ),
      linkedP(
        "For more examples and review questions, see Nielsen Norman Group’s ",
        externalLink(
          "error message guidelines",
          "https://www.nngroup.com/articles/error-message-guidelines/",
        ),
        ". The general ",
        externalLink(
          "Plain Language Guidelines",
          "https://www.plainlanguage.gov/guidelines/",
        ),
        " also offer helpful advice on direct words and clear structure. Adapt examples to your product rather than copying them without context.",
      ),
      h2("Explain loading, empty, and success states"),
      p(
        "Interface copy matters when there is nothing to show or when a task takes time. An empty state can explain why a list is empty and what the person can do next. A loading message can say what is happening without pretending that the result is ready. A success message should confirm the action and any important follow-up, such as when a receipt will arrive or where a saved file can be found.",
      ),
      p(
        "Keep status messages specific. “Working…” may be enough for a very brief wait, while a longer task may need an estimate or a way to leave and return. Do not use a cheerful success message if the service has not confirmed success. If the product saved only part of the work, say which part. Clear status text gives people a reliable picture of what the system did and what remains in their control.",
      ),
      h2("Use a consistent voice and a flexible tone"),
      p(
        "A product voice should sound like the same organization across common tasks. Define a few practical principles such as clear, calm, and respectful, then show what those principles look like in interface copy. Tone can change with the moment: a welcome message can feel warm, while a payment error should be direct and steady. Avoid forcing humor into a serious situation or using informal language that makes a high-stakes action feel careless.",
      ),
      p(
        "A small style guide can record preferred terms, capitalization, number formats, and how the product refers to the person. It should help writers make choices, not become a long rulebook that slows them down. Include examples of good labels, helpful instructions, and recovery messages. Review language for different regions and translations before launch. Short English phrases can still become confusing when idioms or cultural references are translated word for word.",
      ),
      h2("Design for accessibility and translation"),
      p(
        "Use words as well as visual signals to explain important changes. Form errors should have programmatic labels so assistive technologies can identify the problem and its field. Instructions should be associated with the right input. Status messages should be announced in a way that does not interrupt unnecessarily. Keep content readable and avoid hiding essential meaning in an image or in a brief color change.",
      ),
      p(
        "Plain language also supports people who read in a second language, people with cognitive disabilities, and anyone who is tired or in a hurry. Use a short sentence when it makes the action clearer. Explain an acronym the first time it appears. Avoid idioms, double negatives, and jokes that rely on cultural context. A concise message is useful when it still contains enough information to make a good decision.",
      ),
      linkedP(
        "For a shared standard, consult the ",
        externalLink(
          "Web Content Accessibility Guidelines",
          "https://www.w3.org/TR/WCAG22/",
        ),
        ". The guidelines support accessible content and interaction, while content reviews help teams decide whether a particular sentence is understandable to its audience.",
      ),
      h2("Test the words in the real interface"),
      p(
        "Read a sentence in its actual screen, not only in a document. A label may feel clear in a spreadsheet but become confusing beside another control. A helper message may be too far from the field it explains. A button may not say whether it saves a draft or publishes it. Try a clickable prototype, give someone a simple task, and listen to how they describe what they expect before and after using the control.",
      ),
      p(
        "Review common tasks with people who have not learned the product’s internal language. Ask them to explain what a label means, find a field, recover from an example error, or identify what happens after a confirmation. If they guess incorrectly, revise the copy and test again. Track repeated support questions and form abandonment as signals, but avoid claiming that a wording change caused a business result unless you can support that conclusion.",
      ),
      h2("Quick reference: move from task to clear copy"),
      diagram(
        "A practical UX writing flow",
        "Write the words where people need them, then test whether the wording supports the next action.",
        [
          { title: "Find the user’s task", detail: "What are they doing now?" },
          { title: "Write a clear label", detail: "Name the action plainly" },
          { title: "Guide and recover", detail: "Explain errors and options" },
          { title: "Confirm what happened", detail: "Show a true next step" },
        ],
      ),
      list(
        "Use a visible label for every form field.",
        "Say what buttons and links will do.",
        "Explain errors with a fix, not blame.",
        "Keep correct input when a form needs attention.",
        "Confirm only what the product has actually completed.",
        "Test copy with real tasks, keyboard use, and assistive technology.",
      ),
      columns(
        {
          title: "Write for understanding",
          text: "Choose familiar words, give enough context, and place instructions next to the decision they support.",
          bullets: ["One action per label.", "A helpful example when needed."],
        },
        {
          title: "Write for recovery",
          text: "Tell people what happened, what they can do, and whether their existing work is still safe.",
          bullets: ["A specific error and fix.", "An honest confirmation."],
        },
      ),
      tableBlock(
        "UX writing checklist for common interface moments",
        ["Moment", "Helpful copy does this", "Avoid"],
        [
          [
            "Button",
            "Names the result of the action",
            "Vague labels like “Go”",
          ],
          [
            "Form field",
            "Shows a persistent label and useful hint",
            "Placeholder-only instructions",
          ],
          [
            "Error",
            "Explains the issue and how to fix it",
            "Blame or “Something went wrong”",
          ],
          [
            "Success",
            "Confirms a completed action and next step",
            "Promising an unconfirmed result",
          ],
        ],
      ),
      linkedP(
        "Clear UX writing supports the larger experience. Read ",
        internalLink(
          "the UI/UX design guide",
          "/journal/start-with-the-moment-not-the-screen",
        ),
        " for user-centered flow and research, ",
        internalLink(
          "the website accessibility checklist",
          "/journal/website-accessibility-checklist-inclusive-design",
        ),
        " for inclusive interaction, and ",
        internalLink(
          "the SaaS landing page guide",
          "/journal/saas-landing-page-design-conversion-guide",
        ),
        " for clear product messaging. Good interface writing is not about adding more words. It is about giving people the words they need at the moment they need them.",
      ),
    ],
  },
];
