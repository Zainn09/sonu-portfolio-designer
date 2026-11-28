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
    title: "Soft focus study",
    medium: "LIGHT / IMAGE",
    category: "IMAGE",
    artwork: "photography",
    note: "A placeholder for a future study in light, surface, and product form.",
  },
  {
    number: "02",
    title: "Type finds its pace",
    medium: "MOTION / TYPE",
    category: "MOTION",
    artwork: "motion",
    note: "A typographic motion sketch. Replace with an original animation.",
  },
  {
    number: "03",
    title: "One clear next step",
    medium: "INTERFACE / FLOW",
    category: "INTERFACE",
    artwork: "interface",
    note: "An interface composition, shown as a design exercise—not a shipped product.",
  },
  {
    number: "04",
    title: "A format, not a face",
    medium: "AI-ASSISTED / CONCEPT",
    category: "AI / UGC",
    artwork: "ugc",
    note: "A synthetic-content format study. No real person or customer claim is represented.",
  },
  {
    number: "05",
    title: "The object in space",
    medium: "PRODUCT / IMAGE",
    category: "IMAGE",
    artwork: "product",
    note: "A replaceable product-art direction slot for an original image series.",
  },
  {
    number: "06",
    title: "A page in three frames",
    medium: "WEBSITE / INTERACTION",
    category: "INTERFACE",
    artwork: "website",
    note: "A responsive website layout idea. Replace with real screens and copy.",
  },
  {
    number: "07",
    title: "Cut on the feeling",
    medium: "EDIT / MOTION",
    category: "MOTION",
    artwork: "development",
    note: "A visual placeholder for a short edit shaped around a single feeling.",
  },
  {
    number: "08",
    title: "Small system, big mood",
    medium: "VISUAL / EXPERIMENT",
    category: "IMAGE",
    artwork: "photography",
    note: "An open slot for visual experimentation. Add an original personal study.",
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
            <span className="eyebrow">A VISUAL PLAYGROUND / NO BRIEF</span>
            <h2 className="display-heading" id="playground-title">
              Not everything
              <br />
              needs <em>a brief.</em>
            </h2>
          </div>
          <p>
            A little room for light, type, interfaces, and moving images to be
            curious. These are clearly marked concept slots—not completed client
            work.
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
            {String(visibleExperiments.length).padStart(2, "0")} / CONCEPTUAL
            STUDIES
          </span>
        </div>
        <div className="playground__grid">
          {visibleExperiments.map((experiment) => (
            <article className="experiment-card" key={experiment.number}>
              <div className="experiment-card__visual">
                <ProjectArtwork
                  kind={experiment.artwork}
                  label={
                    experiment.category === "AI / UGC"
                      ? "AI-ASSISTED CONCEPT / NOT A TESTIMONIAL"
                      : "VISUAL EXPERIMENT / PLACEHOLDER"
                  }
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
                <span>PERSONAL STUDY SLOT</span>
              </div>
              <h3>{experiment.title}</h3>
              <p>{experiment.note}</p>
            </article>
          ))}
        </div>
        <p className="playground__note">
          <span aria-hidden="true">✳</span> Replace each frame with an original
          experiment before presenting it as personal work.
        </p>
      </div>
    </section>
  );
}
