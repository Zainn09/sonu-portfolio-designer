"use client";

import {
  type PointerEvent as ReactPointerEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  useRef,
  useState,
} from "react";
import { ArrowIcon, PauseIcon, PlayIcon } from "@/components/Icons";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import type { ArtworkKind } from "@/lib/projects";

type FrameSlide = {
  number: string;
  title: string;
  headline: string;
  artwork: ArtworkKind;
  note: string;
};

const frameSlides: FrameSlide[] = [
  {
    number: "001",
    title: "PRODUCT",
    headline: "Surface, light, and a point of view.",
    artwork: "photography",
    note: "Product imagery placeholder — replace with an original photograph.",
  },
  {
    number: "002",
    title: "MOTION",
    headline: "Typography with a sense of timing.",
    artwork: "motion",
    note: "Motion study placeholder — replace with an approved animation or edit.",
  },
  {
    number: "003",
    title: "CINEMATIC",
    headline: "Let one frame suggest the next.",
    artwork: "product",
    note: "Cinematic frame placeholder — replace with original footage.",
  },
  {
    number: "004",
    title: "AI / UGC",
    headline: "A format is not a testimonial.",
    artwork: "ugc",
    note: "AI-assisted concept placeholder — no real customer is represented.",
  },
  {
    number: "005",
    title: "EXPERIMENT",
    headline: "Follow the unexpected detail.",
    artwork: "website",
    note: "Visual experiment placeholder — replace with your own exploration.",
  },
];

/** Restored carousel from the original portfolio; every visual remains a labeled slot. */
export function FrameLab() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const pointerStart = useRef<number | null>(null);
  const current = frameSlides[activeIndex];

  const select = (index: number) => {
    setActiveIndex((index + frameSlides.length) % frameSlides.length);
    setPlaying(false);
  };
  const previous = () => select(activeIndex - 1);
  const next = () => select(activeIndex + 1);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    if (Math.abs(distance) > 45) distance > 0 ? previous() : next();
    pointerStart.current = null;
  };

  return (
    <section
      className="frame-lab section-light"
      id="frame-lab"
      aria-labelledby="frame-lab-title"
    >
      <div className="site-shell">
        <div className="section-index">
          <span>07 / ORIGINAL CREATIVE SECTION</span>
          <span>THE FRAME LAB</span>
        </div>
        <div className="frame-lab__heading" data-reveal>
          <div>
            <span className="eyebrow">A VISUAL PLAYGROUND</span>
            <h2 className="display-heading" id="frame-lab-title">
              Some ideas need
              <br />
              an interface.
              <br />
              <em>Others need a frame.</em>
            </h2>
          </div>
          <p>
            Photography, AI-assisted concepts, motion, and cinematic edits sit
            together here—not as a list, but as a living sequence. Every preview
            is a replaceable placeholder.
          </p>
        </div>
        <div
          className={`frame-lab__stage ${playing ? "is-playing" : ""}`}
          role="region"
          aria-roledescription="carousel"
          aria-label={`Frame ${current.number}: ${current.title}. Swipe or use the controls to browse. Use left and right arrow keys to move between frames.`}
          tabIndex={0}
          data-cursor="DRAG"
          onKeyDown={handleKeyDown}
          onPointerDown={(event) => {
            pointerStart.current = event.clientX;
          }}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStart.current = null;
          }}
        >
          <ProjectArtwork
            key={current.number}
            kind={current.artwork}
            label={
              current.title === "AI / UGC"
                ? "AI-ASSISTED / NOT A TESTIMONIAL"
                : "VISUAL PLACEHOLDER / REPLACE"
            }
          />
          <div className="frame-lab__shade" />
          <div className="frame-lab__meta">
            <span>SONU FRAME LAB / {current.number}</span>
            <span>{current.title}</span>
          </div>
          <div
            className="frame-lab__copy"
            aria-live="polite"
            aria-atomic="true"
          >
            <span>{current.title} / FRAME STUDY</span>
            <h3>{current.headline}</h3>
            <p>{current.note}</p>
          </div>
          <button
            className="frame-lab__play"
            type="button"
            aria-pressed={playing}
            aria-label={playing ? "Pause visual study" : "Play visual study"}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
            <span>{playing ? "PAUSE VISUAL LOOP" : "PLAY VISUAL LOOP"}</span>
          </button>
        </div>
        <div className="frame-lab__nav">
          <div
            className="frame-lab__tabs"
            role="group"
            aria-label="Choose a visual frame"
          >
            {frameSlides.map((slide, index) => (
              <button
                key={slide.number}
                type="button"
                aria-pressed={activeIndex === index}
                className={activeIndex === index ? "is-active" : ""}
                onClick={() => select(index)}
              >
                <span>{slide.number}</span>
                <b>{slide.title}</b>
              </button>
            ))}
          </div>
          <div className="frame-lab__arrows">
            <button
              className="icon-button"
              type="button"
              aria-label="Previous visual frame"
              onClick={previous}
            >
              <ArrowIcon className="icon-flip" />
            </button>
            <button
              className="icon-button"
              type="button"
              aria-label="Next visual frame"
              onClick={next}
            >
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
