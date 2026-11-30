"use client";

import { useState } from "react";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import type { ArtworkKind } from "@/lib/projects";

type ExperimentCategory = "IMAGE" | "MOTION" | "INTERFACE" | "AI / UGC";
type Experiment = {
  number: string;
  title: string;
  medium: string;
  category: ExperimentCategory;
  artwork: ArtworkKind;
  note: string;
};

const filters = ["ALL", "IMAGE", "MOTION", "INTERFACE", "AI / UGC"] as const;
type Filter = (typeof filters)[number];

const experiments: Experiment[] = [
  {
    number: "01",
    title: "Olive / hard light",
    medium: "STILL LIFE / IMAGE",
    category: "IMAGE",
    artwork: "photography",
    note: "A single object, one hard shadow, and a green reflection create a compact art-direction study.",
  },
  {
    number: "02",
    title: "Six seconds of pause",
    medium: "MOTION / TYPE",
    category: "MOTION",
    artwork: "motion",
    note: "A short typographic sequence uses one reveal and a deliberate pause instead of constant movement.",
  },
  {
    number: "03",
    title: "Everyday / this week",
    medium: "INTERFACE / PRODUCT",
    category: "INTERFACE",
    artwork: "interface",
    note: "A dashboard study makes priorities, focus time, and the next useful action easy to scan.",
  },
  {
    number: "04",
    title: "No Script / format study",
    medium: "AI / UGC / DISCLOSURE",
    category: "AI / UGC",
    artwork: "ugc",
    note: "A fictional short-form storyboard keeps a casual creator format separate from real reviews and testimonials.",
  },
  {
    number: "05",
    title: "Pause / make space",
    medium: "PRODUCT / FLOW",
    category: "INTERFACE",
    artwork: "product",
    note: "A weekly planning flow favors realistic pacing, quick capture, and an easy way to adjust the plan.",
  },
  {
    number: "06",
    title: "Plain Sight / one promise",
    medium: "WEBSITE / SAAS",
    category: "INTERFACE",
    artwork: "website",
    note: "A product-page concept introduces one clear benefit before expanding into features and details.",
  },
  {
    number: "07",
    title: "The Local / three screens",
    medium: "WEB / RESPONSIVE",
    category: "INTERFACE",
    artwork: "development",
    note: "A studio-site layout reflows its story across desktop, tablet, and mobile sizes.",
  },
  {
    number: "08",
    title: "Afterimage / last frame",
    medium: "VISUAL / EXPERIMENT",
    category: "IMAGE",
    artwork: "photography",
    note: "An abstract still-life frame explores material, negative space, and a single sharp accent.",
  },
];

export function CreativePlayground() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const visibleExperiments =
    filter === "ALL"
      ? experiments
      : experiments.filter((experiment) => experiment.category === filter);

  return (
    <section
      className="playground section-light"
      id="playground"
      aria-labelledby="playground-title"
    >
      <div className="site-shell">
        <div className="playground__intro" data-reveal>
          <div>
            <span className="eyebrow">
              A VISUAL PLAYGROUND / PERSONAL STUDIES
            </span>
            <h2 className="display-heading" id="playground-title">
              Not everything
              <br />
              needs <em>a brief.</em>
            </h2>
          </div>
          <p>
            Small experiments for light, type, interfaces, and storytelling.
            Each frame is a self-initiated concept, not a client commission.
          </p>
        </div>
        <div className="playground__toolbar">
          <div
            className="playground__filters"
            role="group"
            aria-label="Filter visual experiments"
          >
            {filters.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={filter === item}
                className={filter === item ? "is-active" : ""}
                onClick={() => setFilter(item)}
              >
                {item === "ALL" ? "ALL STUDIES" : item}
              </button>
            ))}
          </div>
          <span aria-live="polite">
            {String(visibleExperiments.length).padStart(2, "0")} / PERSONAL
            STUDIES
          </span>
        </div>
        <div className="playground__grid">
          {visibleExperiments.map((experiment) => (
            <article className="experiment-card" key={experiment.number}>
              <div className="experiment-card__visual">
                <ProjectArtwork
                  kind={experiment.artwork}
                  label={`${experiment.title.toUpperCase()} / STUDY`}
                />
                <span className="experiment-card__number">
                  {experiment.number}
                </span>
                <span className="experiment-card__medium">
                  {experiment.medium}
                </span>
              </div>
              <div className="experiment-card__meta">
                <span>{experiment.category}</span>
                <span>PERSONAL / 2026</span>
              </div>
              <h3>{experiment.title}</h3>
              <p>{experiment.note}</p>
            </article>
          ))}
        </div>
        <p className="playground__note">
          <span aria-hidden="true">✳</span> Independent studies in digital
          design, image-making, and motion. No client results are implied.
        </p>
      </div>
    </section>
  );
}
