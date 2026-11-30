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
    note: "A still-life direction study using glass, stone, and a single sharp highlight.",
  },
  {
    number: "002",
    title: "MOTION",
    headline: "Typography with a sense of timing.",
    artwork: "motion",
    note: "A typography loop built around clear timing, a short pause, and one final reveal.",
  },
  {
    number: "003",
    title: "CINEMATIC",
    headline: "Let one frame suggest the next.",
    artwork: "product",
    note: "A cinematic composition study using one moving shape to suggest the next frame.",
  },
  {
    number: "004",
    title: "AI / UGC",
    headline: "A format is not a testimonial.",
    artwork: "ugc",
    note: "A fictional creator-format storyboard. No real customer, endorsement, or personal result is represented.",
  },
  {
    number: "005",
    title: "EXPERIMENT",
    headline: "Follow the unexpected detail.",
    artwork: "website",
    note: "A layout study that follows one visual detail from its first frame to its last.",
  },
];

/** A carousel of original vector-style concept art and clear, non-client studies. */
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
            Photography direction, motion, and visual storytelling sit together
            here—not as a list, but as a sequence of self-initiated studies.
            Each frame explores a different creative decision.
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
                ? "FICTIONAL FORMAT / NOT A TESTIMONIAL"
                : `${current.title} / CONCEPT STUDY`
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
