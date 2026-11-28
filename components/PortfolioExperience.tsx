"use client";

import Link from "next/link";
import {
  FormEvent,
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  type CSSProperties,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowIcon,
  ChevronIcon,
  PauseIcon,
  PlayIcon,
  VolumeIcon,
  VolumeOffIcon,
} from "@/components/Icons";
import { CreativePlayground } from "@/components/CreativePlayground";
import { FrameLab } from "@/components/FrameLab";
import { JournalArticleCard } from "@/components/JournalArticleCard";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { SONULogo, SONUSymbol } from "@/components/SONULogo";
import {
  categories,
  featuredProjects,
  projects,
  type ArtworkKind,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";
import { getPublishedJournalEntries } from "@/lib/journal";
import { CONTACT_EMAIL, PROJECT_TYPES, SOCIAL_LINKS } from "@/lib/site";

const navigation = [
  { id: "work", label: "PROJECT INDEX" },
  { id: "featured", label: "FEATURED FRAME" },
  { id: "expertise", label: "CAPABILITIES" },
  { id: "process", label: "BEHIND THE FRAME" },
  { id: "collaboration", label: "WORKING TOGETHER" },
  { id: "about", label: "ABOUT ABDULLAH" },
  { id: "sonu-lab", label: "THE SONU LAB" },
  { id: "frame-lab", label: "THE FRAME LAB" },
  { id: "playground", label: "PLAYGROUND" },
  { id: "journal", label: "JOURNAL" },
  { id: "contact", label: "CONTACT" },
];

const services = [
  {
    no: "01",
    title: "UI/UX & PRODUCT DESIGN",
    summary: "Make the useful feel considered.",
    detail:
      "Interfaces, user flows, wireframes, prototypes, responsive layouts, and product systems that give people a clear next step.",
    skills: [
      "Interface design",
      "User flows",
      "Wireframes",
      "Prototypes",
      "Design systems",
      "Product screens",
    ],
    artwork: "interface" as ArtworkKind,
    projectSlugs: ["interface-study", "product-experience-study"],
  },
  {
    no: "02",
    title: "SAAS & WEBSITE DESIGN",
    summary: "Give a digital product a clear front door.",
    detail:
      "SaaS websites, landing pages, business websites, page structures, and responsive experiences that explain the product before they decorate it.",
    skills: [
      "SaaS websites",
      "Landing pages",
      "Page structure",
      "Responsive UI",
      "Product storytelling",
    ],
    artwork: "website" as ArtworkKind,
    projectSlugs: ["saas-website-study"],
  },
  {
    no: "03",
    title: "WEBSITE DEVELOPMENT",
    summary: "Take the designed experience into the browser.",
    detail:
      "Responsive website builds and digital product pages, with the implementation approach kept specific to the real project and tools used.",
    skills: [
      "Responsive builds",
      "Interaction details",
      "Page implementation",
      "Digital product sites",
    ],
    artwork: "development" as ArtworkKind,
    projectSlugs: ["website-build-study"],
  },
  {
    no: "04",
    title: "PRODUCT PHOTOGRAPHY",
    summary: "Find the image inside the object.",
    detail:
      "Product-focused imagery shaped through composition, light, surface, and visual direction—then refined for its real context.",
    skills: [
      "Product imagery",
      "Composition",
      "Lighting",
      "Art direction",
      "Image editing",
    ],
    artwork: "photography" as ArtworkKind,
    projectSlugs: ["product-photography-study"],
  },
  {
    no: "05",
    title: "AI / UGC-STYLE CONTENT",
    summary: "Make the format honest as well as engaging.",
    detail:
      "AI-assisted visual concepts and UGC-style video formats. Synthetic scenes are identified clearly and are never presented as real customer testimony.",
    skills: [
      "AI-assisted visuals",
      "UGC-style format",
      "Short-form video",
      "Product stories",
      "Concept sequences",
    ],
    artwork: "ugc" as ArtworkKind,
    projectSlugs: ["ai-ugc-content-study"],
  },
  {
    no: "06",
    title: "MOTION & CINEMATIC EDITING",
    summary: "Let timing carry part of the story.",
    detail:
      "Motion graphics, typography animation, visual transitions, short edits, and cinematic pacing that make the message move with intention.",
    skills: [
      "Motion graphics",
      "Video editing",
      "Typography motion",
      "Transitions",
      "Cinematic edits",
    ],
    artwork: "motion" as ArtworkKind,
    projectSlugs: ["motion-edit-study"],
  },
];

const processSteps = [
  {
    no: "01",
    title: "IDEA",
    text: "Start with the reason the work needs to exist.",
  },
  {
    no: "02",
    title: "EXPLORE",
    text: "Look for the real audience, context, and constraints.",
  },
  {
    no: "03",
    title: "DESIGN",
    text: "Shape the structure, visual language, and interaction.",
  },
  {
    no: "04",
    title: "BUILD",
    text: "Make the digital experience work across its frames.",
  },
  {
    no: "05",
    title: "CREATE",
    text: "Develop the image, motion, or story the idea needs.",
  },
  {
    no: "06",
    title: "DELIVER",
    text: "Refine the details and prepare the final output.",
  },
];

const labModes = [
  {
    label: "FRAME",
    title: "A frame gives an idea focus.",
    description:
      "Move across the mark. A small shift changes the point of view.",
  },
  {
    label: "FORM",
    title: "Form gives the idea a language.",
    description: "A system can be quiet, expressive, or somewhere between.",
  },
  {
    label: "MOTION",
    title: "Motion gives the idea a pulse.",
    description: "The same shape can tell a different story when it moves.",
  },
];

function IconButton({
  label,
  children,
  onClick,
  disabled = false,
  pressed,
}: {
  label: string;
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  pressed?: boolean;
}) {
  return (
    <button
      className="icon-button"
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

function Header({ active }: { active: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 36);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return () => document.body.classList.remove("menu-open");
    const frame = window.requestAnimationFrame(() =>
      firstMenuLinkRef.current?.focus(),
    );
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const keepFocusInMenu = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const menu = document.getElementById("sonu-mega-menu");
      const focusable = Array.from(
        menu?.querySelectorAll<HTMLElement>(
          'a[href], button:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => !element.hasAttribute("disabled"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", keepFocusInMenu);
    return () => window.removeEventListener("keydown", keepFocusInMenu);
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuTriggerRef.current?.focus();
  };
  const selectMenuLink = () => {
    setMenuOpen(false);
    menuTriggerRef.current?.focus();
  };

  return (
    <header
      className={`site-header ${scrolled ? "site-header--scrolled" : ""} ${menuOpen ? "site-header--open" : ""}`}
    >
      <div className="site-header__inner site-shell">
        <a
          className="site-brand"
          href="#home"
          aria-label="SONU home"
          onClick={() => setMenuOpen(false)}
        >
          <SONULogo className="site-brand__logo" />
          <span>ABDULLAH / SONU</span>
        </a>
        <button
          ref={menuTriggerRef}
          className={`menu-trigger ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="sonu-mega-menu"
          aria-label={
            menuOpen ? "Close navigation index" : "Open navigation index"
          }
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "CLOSE INDEX" : "EXPLORE INDEX"}</span>
          <i aria-hidden="true">
            <b />
            <b />
          </i>
        </button>
        <a
          className="site-header__cta"
          href="#contact"
          onClick={() => setMenuOpen(false)}
        >
          LET&apos;S TALK <ArrowIcon />
        </a>
      </div>
      <div className="mega-menu" id="sonu-mega-menu" hidden={!menuOpen}>
        <button
          className="mega-menu__backdrop"
          type="button"
          tabIndex={-1}
          aria-label="Close navigation index"
          onClick={closeMenu}
        />
        <div
          className="mega-menu__panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mega-menu-title"
        >
          <div className="site-shell">
            <div className="mega-menu__top">
              <div>
                <span className="eyebrow">SONU / PORTFOLIO INDEX</span>
                <h2 id="mega-menu-title">
                  Find your way <em>through.</em>
                </h2>
              </div>
              <p>
                One creative point of view, moving between interfaces, images,
                and frames.
              </p>
              <button
                className="mega-menu__close"
                type="button"
                onClick={closeMenu}
              >
                CLOSE <b>×</b>
              </button>
            </div>
            <div className="mega-menu__grid">
              <section
                className="mega-menu__group mega-menu__group--explore"
                aria-labelledby="menu-explore-title"
              >
                <h3 id="menu-explore-title">01 / EXPLORE</h3>
                <nav
                  className="mega-menu__link-grid"
                  aria-label="Portfolio sections"
                >
                  {navigation.map((item, index) => (
                    <a
                      ref={index === 0 ? firstMenuLinkRef : undefined}
                      href={`#${item.id}`}
                      key={item.id}
                      aria-current={active === item.id ? "location" : undefined}
                      onClick={selectMenuLink}
                    >
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <b>{item.label}</b>
                      <ArrowIcon />
                    </a>
                  ))}
                </nav>
              </section>
              <section
                className="mega-menu__group"
                aria-labelledby="menu-practice-title"
              >
                <h3 id="menu-practice-title">02 / PRACTICE</h3>
                <div className="mega-menu__service-list">
                  {services.map((service) => (
                    <a
                      href="#expertise"
                      key={service.no}
                      onClick={selectMenuLink}
                    >
                      <span>{service.no}</span>
                      <b>{service.title}</b>
                      <ArrowIcon />
                    </a>
                  ))}
                </div>
              </section>
              <section
                className="mega-menu__group"
                aria-labelledby="menu-frames-title"
              >
                <h3 id="menu-frames-title">03 / PROJECT SLOTS</h3>
                <div className="mega-menu__project-list">
                  {featuredProjects.slice(0, 3).map((project) => (
                    <Link
                      href={`/work/${project.slug}`}
                      key={project.slug}
                      onClick={selectMenuLink}
                    >
                      <span>{project.number}</span>
                      <b>{project.title}</b>
                      <ArrowIcon />
                    </Link>
                  ))}
                </div>
                <p className="mega-menu__note">
                  CONCEPTUAL STRUCTURES / NOT CLIENT CASE STUDIES
                </p>
              </section>
              <aside className="mega-menu__callout">
                <SONUSymbol />
                <span>ABDULLAH / SONU</span>
                <h3>
                  Design across screens, images <em>and moving frames.</em>
                </h3>
                <p>Tell me what you&apos;re thinking about making.</p>
                <a
                  className="button button--lime"
                  href="#contact"
                  onClick={selectMenuLink}
                >
                  START A CONVERSATION <ArrowIcon />
                </a>
              </aside>
            </div>
            <div className="mega-menu__footer">
              <span>DESIGN × DIGITAL × MOTION</span>
              <span>
                01—{String(navigation.length).padStart(2, "0")} / PORTFOLIO
                INDEX
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoAvailable, setVideoAvailable] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/media/sonu-hero-showreel.mp4", {
      method: "HEAD",
      signal: controller.signal,
      cache: "no-store",
    })
      .then((response) => setVideoAvailable(response.ok))
      .catch(() => setVideoAvailable(false));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!videoAvailable || !video) {
      setPaused(reducedMotion);
      return;
    }
    if (reducedMotion) {
      video.pause();
      setPaused(true);
      return;
    }
    video.muted = true;
    setMuted(true);
    video
      .play()
      .then(() => setPaused(false))
      .catch(() => setPaused(true));
  }, [videoAvailable, reducedMotion]);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!videoAvailable || !video) {
      setPaused((value) => !value);
      return;
    }
    if (video.paused) {
      try {
        await video.play();
        setPaused(false);
      } catch {
        setPaused(true);
      }
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video || !videoReady) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
  };

  return (
    <section
      className={`hero ${paused ? "hero--paused" : ""}`}
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="hero__media" aria-hidden="true">
        <picture className="hero__picture">
          <source
            media="(max-width: 540px)"
            srcSet="/images/sonu-hero-mobile-poster.webp"
          />
          <img
            src="/images/sonu-hero-poster.webp"
            alt=""
            className="hero__poster"
            fetchPriority="high"
          />
        </picture>
        <video
          ref={videoRef}
          className={`hero__video ${videoReady && !videoError ? "is-ready" : ""}`}
          poster="/images/sonu-hero-poster.webp"
          muted
          loop
          playsInline
          preload={reducedMotion ? "none" : "metadata"}
          onCanPlay={() => {
            setVideoReady(true);
            setVideoError(false);
          }}
          onError={() => {
            setVideoReady(false);
            setVideoError(true);
          }}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        >
          {videoAvailable && (
            <source src="/media/sonu-hero-showreel.mp4" type="video/mp4" />
          )}
        </video>
        <div className="hero__overlay" />
        <div className="hero__grain" />
      </div>
      <div className="hero__content site-shell">
        <div className="hero__eyebrow">
          <span>
            <i className="acid-dot" /> INDEPENDENT DIGITAL DESIGNER / CREATIVE
          </span>
          <span>ABDULLAH, KNOWN AS SONU</span>
        </div>
        <h1 className="hero__title" id="hero-title">
          I TURN IDEAS
          <br />
          INTO DIGITAL
          <br />
          <em>EXPERIENCES.</em>
        </h1>
        <div className="hero__bottom">
          <p>
            Product thinking, visual craft, and motion—brought together around
            the idea.
          </p>
          <div className="hero__actions">
            <a className="button button--lime" href="#work">
              EXPLORE THE WORK <ArrowIcon />
            </a>
            <a className="text-link text-link--light" href="#about">
              MEET ABDULLAH <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="hero__foot">
          <span>UI/UX — SAAS — WEB — PHOTOGRAPHY — MOTION</span>
          <span>
            {videoReady
              ? "SHOWREEL / PLAYING"
              : videoError
                ? "SHOWREEL / POSTER FALLBACK"
                : "SHOWREEL SLOT / POSTER FALLBACK"}
          </span>
        </div>
      </div>
      <div
        className="hero__controls"
        role="group"
        aria-label="Hero media controls"
      >
        <IconButton
          label={
            reducedMotion && !videoAvailable
              ? "Hero motion disabled by your reduced-motion preference"
              : videoAvailable
                ? paused
                  ? "Play showreel"
                  : "Pause showreel"
                : paused
                  ? "Resume hero poster motion"
                  : "Pause hero poster motion"
          }
          onClick={togglePlayback}
          disabled={!videoAvailable && reducedMotion}
          pressed={!paused}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </IconButton>
        <IconButton
          label={
            videoReady
              ? muted
                ? "Unmute showreel"
                : "Mute showreel"
              : "Showreel sound unavailable"
          }
          onClick={toggleSound}
          disabled={!videoReady}
          pressed={!muted}
        >
          {muted ? <VolumeOffIcon /> : <VolumeIcon />}
        </IconButton>
        {!videoAvailable && (
          <span className="hero__slot-hint">
            Add approved footage at <code>/media/sonu-hero-showreel.mp4</code>
          </span>
        )}
      </div>
      <a className="hero__scroll" href="#work">
        <span>SCROLL TO ENTER</span>
        <i />
      </a>
    </section>
  );
}

function Identity() {
  return (
    <section
      className="identity section-light"
      id="about"
      aria-labelledby="identity-title"
    >
      <div className="site-shell">
        <div className="identity__heading" data-reveal>
          <h2 className="display-heading" id="identity-title">
            One name.
            <br />
            <em>Many ways to make.</em>
          </h2>
          <p className="identity__lead">
            Designers call me <strong>SONU</strong>.<br />
            My name is Abdullah.
          </p>
        </div>
        <div className="identity__layout">
          <div
            className="identity__collage"
            aria-label="Replaceable editorial collage for Abdullah's portrait and work"
          >
            <div className="identity__collage-note identity__collage-note--top">
              A CREATIVE PRACTICE / 001—006
            </div>
            <div className="identity__mini identity__mini--interface">
              <ProjectArtwork kind="interface" label="INTERFACE / SLOT" />
            </div>
            <div
              className="identity__portrait"
              role="img"
              aria-label="Portrait placeholder for Abdullah; replace before launch"
            >
              <div className="identity__portrait-mark">
                A<span>.</span>
              </div>
              <div className="identity__portrait-copy">
                <span>PORTRAIT SLOT / REPLACE WITH ABDULLAH</span>
                <b>
                  THE PERSON
                  <br />
                  BEHIND SONU.
                </b>
              </div>
            </div>
            <div className="identity__mini identity__mini--motion">
              <ProjectArtwork kind="motion" label="MOTION / SLOT" />
            </div>
            <div className="identity__mini identity__mini--photo">
              <ProjectArtwork kind="photography" label="IMAGE / SLOT" />
            </div>
            <div className="identity__collage-note identity__collage-note--bottom">
              INTERFACES / IMAGES / MOTION
            </div>
          </div>
          <div className="identity__copy">
            <p>
              I move between interfaces, digital products, websites, product
              photography, and moving images. I like when one idea can be
              understood clearly, felt visually, and carried all the way through
              to its final frame.
            </p>
            <p>
              Not a list of unrelated services. A single creative point of
              view—applied to whatever the idea needs.
            </p>
            <div className="signature-lockup">
              <span className="signature-lockup__name">Abdullah</span>
              <svg viewBox="0 0 200 24" aria-hidden="true">
                <path d="M3 16c39-12 64-13 94-8 27 5 45 7 67 1 14-4 23-7 32-6" />
              </svg>
              <small>SIGNATURE-STYLE PLACEHOLDER / REPLACE WITH YOUR OWN</small>
            </div>
            <a className="text-link text-link--ink" href="#process">
              HOW I APPROACH THE WORK <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="identity__signature-line">
          <span>THE THROUGH-LINE</span>
          <p>
            I design how things <em>work, feel, and move.</em>
          </p>
          <SONUSymbol />
        </div>
      </div>
    </section>
  );
}

function DisciplineTicker() {
  const disciplines = [
    "UI/UX",
    "PRODUCT DESIGN",
    "SAAS / WEB",
    "WEB DEVELOPMENT",
    "PRODUCT IMAGE",
    "AI-ASSISTED VISUALS",
    "MOTION",
    "CINEMATIC EDITING",
  ];
  return (
    <div className="discipline-ticker">
      <p className="discipline-ticker__sr">{disciplines.join(" · ")}</p>
      <div className="discipline-ticker__window" aria-hidden="true">
        {[0, 1].map((repeat) => (
          <div className="discipline-ticker__set" key={repeat}>
            {disciplines.map((discipline) => (
              <span key={discipline}>
                {discipline}
                <i>✳</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ResponsiveSitePreview() {
  return (
    <div className="responsive-preview" aria-hidden="true">
      <div className="responsive-preview__desktop">
        <div className="responsive-preview__browser">
          <i />
          <i />
          <i />
          <span>WEBSITE SCREEN / CONCEPT MOCKUP</span>
          <b>↗</b>
        </div>
        <div className="responsive-preview__page">
          <div className="responsive-preview__nav">
            <b>PRODUCT / LOGO SLOT</b>
            <span>PLATFORM</span>
            <span>HOW IT WORKS</span>
            <span>ABOUT</span>
            <i>GET STARTED ↗</i>
          </div>
          <div className="responsive-preview__hero-copy">
            <small>SAAS WEBSITE / DESIGN STUDY</small>
            <h3>
              Make the
              <br />
              <em>complex</em> clear.
            </h3>
            <p>
              A responsive page structure, ready for real product messaging and
              imagery.
            </p>
            <span>
              EXPLORE THE EXPERIENCE <b>↗</b>
            </span>
          </div>
          <div className="responsive-preview__page-art">
            <div className="responsive-preview__frame">
              <i />
              <i />
              <i />
              <b>PRODUCT SCREEN / REPLACE</b>
              <span>01</span>
            </div>
            <div className="responsive-preview__page-line" />
            <div className="responsive-preview__page-label">
              PAGE STRUCTURE
              <br />/ VISUAL SLOT
            </div>
          </div>
          <div className="responsive-preview__page-foot">
            <span>PRODUCT / WEBSITE</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </div>
      </div>
      <div className="responsive-preview__phones">
        <div className="responsive-preview__phone">
          <div className="responsive-preview__phone-notch" />
          <span>PRODUCT / MOBILE</span>
          <h4>
            Make the
            <br />
            <em>complex</em>
            <br />
            clear.
          </h4>
          <i className="responsive-preview__phone-block" />
          <i className="responsive-preview__phone-line" />
          <i className="responsive-preview__phone-line short" />
          <b>EXPLORE ↗</b>
        </div>
        <div className="responsive-preview__phone responsive-preview__phone--second">
          <div className="responsive-preview__phone-notch" />
          <span>PRODUCT / MOBILE</span>
          <div className="responsive-preview__phone-screen">
            <i />
            <i />
            <i />
            <b>FLOW / SLOT</b>
          </div>
          <h4>
            From thought
            <br />
            to next step.
          </h4>
          <i className="responsive-preview__phone-line" />
          <i className="responsive-preview__phone-line short" />
        </div>
      </div>
      <div className="responsive-preview__warning">
        <i className="acid-dot" /> CONCEPT MOCKUP / REPLACE WITH AN ACTUAL
        PROJECT, SITE, AND MOBILE SCREENS
      </div>
    </div>
  );
}

function FeaturedWork() {
  const [index, setIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const project = featuredProjects[index];
  const previous = () =>
    setIndex(
      (current) =>
        (current - 1 + featuredProjects.length) % featuredProjects.length,
    );
  const next = () =>
    setIndex((current) => (current + 1) % featuredProjects.length);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };
  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    if (Math.abs(delta) > 45) delta > 0 ? previous() : next();
    pointerStart.current = null;
  };

  return (
    <section
      className="spotlight section-light"
      id="featured"
      aria-labelledby="spotlight-title"
    >
      <div className="site-shell">
        <div className="spotlight__intro-row">
          <div>
            <span className="eyebrow">A FEW WORLDS I MOVE BETWEEN</span>
            <h2 className="display-heading" id="spotlight-title">
              Less listing.
              <br />
              <em>More looking.</em>
            </h2>
          </div>
          <p>
            One full frame at a time. These are project slots, not invented
            client work—replace the concepts with your real projects and
            approved media.
          </p>
        </div>
        <div
          className="spotlight__carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured project placeholders. Use arrow keys to move between projects."
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <div
            className="spotlight__stage"
            data-cursor="DRAG"
            onPointerDown={(event) => {
              pointerStart.current = event.clientX;
            }}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              pointerStart.current = null;
            }}
          >
            {project.artwork === "website" ? (
              <ResponsiveSitePreview />
            ) : (
              <ProjectArtwork
                key={project.slug}
                kind={project.artwork}
                label="CONCEPT / REPLACE WITH REAL PROJECT MEDIA"
              />
            )}
            <div className="spotlight__stage-caption">
              <span>
                {project.number} / {project.discipline}
              </span>
              <span>{project.note}</span>
            </div>
          </div>
          <div
            className="spotlight__info"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="spotlight__info-top">
              <span className="eyebrow">
                PROJECT {project.number} / {project.discipline}
              </span>
              <span className="spotlight__year">YEAR / {project.year}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="spotlight__meta">
              <span>ROLE / TO BE ADDED</span>
              <span>SCOPE / TO BE ADDED</span>
            </div>
            <div className="spotlight__bottom">
              <Link
                className="button button--ink"
                href={`/work/${project.slug}`}
              >
                OPEN PROJECT <ArrowIcon />
              </Link>
              <div className="spotlight__controls">
                <div
                  className="spotlight__progress"
                  aria-label={`Slide ${index + 1} of ${featuredProjects.length}`}
                >
                  {featuredProjects.map((item, itemIndex) => (
                    <button
                      key={item.slug}
                      type="button"
                      aria-label={`Go to slide ${itemIndex + 1}: ${item.title}`}
                      aria-current={itemIndex === index ? "true" : undefined}
                      className={itemIndex === index ? "is-active" : ""}
                      onClick={() => setIndex(itemIndex)}
                    >
                      <span>0{itemIndex + 1}</span>
                      <i />
                    </button>
                  ))}
                </div>
                <div className="spotlight__arrows">
                  <IconButton label="Previous project" onClick={previous}>
                    <ArrowIcon className="icon-flip" />
                  </IconButton>
                  <IconButton label="Next project" onClick={next}>
                    <ArrowIcon />
                  </IconButton>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="spotlight__foot">
          <span>FEATURED PROJECT / PLACEHOLDER</span>
          <a href="#work">
            VIEW THE FULL ARCHIVE <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

function WorkArchive() {
  const [filter, setFilter] = useState<"ALL" | ProjectCategory>("ALL");
  const visible =
    filter === "ALL"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));
  return (
    <section
      className="archive section-light"
      id="work"
      aria-labelledby="archive-title"
    >
      <div className="site-shell">
        <div className="section-index">
          <span>02 / PROJECT INDEX</span>
          <span>FILTER BY MEDIUM</span>
        </div>
        <div className="archive__heading" data-reveal>
          <h2 className="archive__title" id="archive-title">
            INTERFACES.
            <br />
            IMAGES.
            <br />
            <em>IN MOTION.</em>
          </h2>
          <p>
            Digital products, websites, photography, and visual stories. Each
            project speaks in its own medium.
          </p>
        </div>
        <div
          className="archive__filters"
          role="group"
          aria-label="Filter work by discipline"
        >
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={filter === category ? "is-active" : ""}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category === "ALL" ? "ALL WORK" : category}
              <i />
            </button>
          ))}
        </div>
        <div className="archive__count" aria-live="polite">
          {String(visible.length).padStart(2, "0")} PROJECT SLOTS / REPLACE WITH
          VERIFIED WORK
        </div>
        <div className="archive__grid">
          {visible.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.slug} />
          ))}
        </div>
        <p className="archive__fineprint">
          <span className="acid-dot" /> Every visual is a temporary layout
          study. No work is represented as a completed client project.
        </p>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project-card project-card--${index % 6}`}>
      <Link
        href={`/work/${project.slug}`}
        className="project-card__link"
        aria-label={`Open ${project.title} project placeholder`}
        data-cursor="VIEW"
      >
        <div className="project-card__media">
          <ProjectArtwork kind={project.artwork} label="MEDIA SLOT / REPLACE" />
          <span className="project-card__open">
            OPEN FRAME <ArrowIcon />
          </span>
        </div>
        <div className="project-card__caption">
          <span>
            {project.number} / {project.discipline}
          </span>
          <span>PROJECT SLOT ↗</span>
        </div>
        <h3>{project.title}</h3>
      </Link>
    </article>
  );
}

function Capabilities() {
  const [active, setActive] = useState(0);
  const current = services[active];
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (active + direction + services.length) % services.length;
    setActive(nextIndex);
    document.getElementById(`service-tab-${nextIndex}`)?.focus();
  };
  return (
    <section
      className="services section-dark"
      id="expertise"
      aria-labelledby="services-title"
    >
      <div className="site-shell">
        <div className="services__heading" data-reveal>
          <div>
            <span className="eyebrow eyebrow--lime">
              A MULTIDISCIPLINARY PRACTICE
            </span>
            <h2 className="display-heading" id="services-title">
              The medium
              <br />
              <em>follows the idea.</em>
            </h2>
          </div>
          <p>
            Pick a discipline to see the kind of work it can hold. No skill
            bars. No one-size-fits-all service cards.
          </p>
        </div>
        <div
          className="services__tabs"
          role="tablist"
          aria-label="SONU services"
          onKeyDown={onKeyDown}
        >
          {services.map((service, index) => (
            <button
              id={`service-tab-${index}`}
              key={service.no}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls="service-panel"
              tabIndex={index === active ? 0 : -1}
              className={index === active ? "is-active" : ""}
              onClick={() => setActive(index)}
            >
              <span>{service.no}</span>
              <b>{service.title}</b>
              <ArrowIcon />
            </button>
          ))}
        </div>
        <div
          className="services__panel"
          role="tabpanel"
          id="service-panel"
          aria-labelledby={`service-tab-${active}`}
          aria-live="polite"
          key={current.no}
        >
          <div className="services__panel-copy">
            <span className="services__large-number">{current.no}</span>
            <span className="eyebrow eyebrow--lime">{current.title}</span>
            <h3>{current.summary}</h3>
            <p>{current.detail}</p>
            <div className="services__skills">
              {current.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <div className="services__related">
              <span>RELATED PROJECT SLOTS</span>
              {current.projectSlugs.map((slug) => {
                const project = projects.find((item) => item.slug === slug);
                return project ? (
                  <Link href={`/work/${slug}`} key={slug}>
                    {project.title} <ArrowIcon />
                  </Link>
                ) : null;
              })}
            </div>
          </div>
          <div className="services__visual">
            <ProjectArtwork
              kind={current.artwork}
              label="EXAMPLE / PLACEHOLDER"
            />
            <span className="services__visual-note">
              VISUAL DIRECTION / SLOT
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function BehindFrame() {
  const [active, setActive] = useState(0);
  const current = processSteps[active];
  return (
    <section
      className="process section-light"
      id="process"
      aria-labelledby="process-title"
    >
      <div className="site-shell">
        <div className="process__heading" data-reveal>
          <div>
            <span className="eyebrow">BEHIND THE FRAME / A WORKING METHOD</span>
            <h2 className="display-heading" id="process-title">
              The work is visible.
              <br />
              <em>So is the thinking.</em>
            </h2>
          </div>
          <p>
            A flexible process, not a promise of a fixed formula. The exact
            steps change with the medium and the problem.
          </p>
        </div>
        <div className="process__line">
          <span>IDEA</span>
          <i />
          <span>EXPLORE</span>
          <i />
          <span>DESIGN</span>
          <i />
          <span>BUILD</span>
          <i />
          <span>CREATE</span>
          <i />
          <span>DELIVER</span>
        </div>
        <div className="process__explorer">
          <div
            className="process__steps"
            role="group"
            aria-label="Explore the working process"
          >
            {processSteps.map((step, index) => (
              <button
                type="button"
                key={step.no}
                aria-pressed={active === index}
                className={active === index ? "is-active" : ""}
                onClick={() => setActive(index)}
              >
                <small>{step.no}</small>
                <span>{step.title}</span>
              </button>
            ))}
          </div>
          <div className="process__detail" aria-live="polite">
            <span>
              {current.no} / {current.title}
            </span>
            <p>{current.text}</p>
            <i>ADD REAL PROCESS FRAMES HERE / FIGMA · BUILD · EDIT · PHOTO</i>
          </div>
        </div>
      </div>
    </section>
  );
}

function Collaboration() {
  const principles = [
    {
      number: "01",
      title: "Ask what matters.",
      description:
        "Find the real question before deciding whether it needs an interface, an image, or a moving frame.",
    },
    {
      number: "02",
      title: "Share the thinking.",
      description:
        "Keep the direction visible early, so feedback can respond to something specific—not a finished surprise.",
    },
    {
      number: "03",
      title: "Finish where it lives.",
      description:
        "Give the final screen, photograph, or edit the care its actual context and audience deserve.",
    },
  ];

  return (
    <section
      className="collaboration section-light"
      id="collaboration"
      aria-labelledby="collaboration-title"
    >
      <div className="site-shell">
        <div className="collaboration__heading" data-reveal>
          <div>
            <span className="eyebrow">WORKING TOGETHER</span>
            <h2 className="display-heading" id="collaboration-title">
              Good work starts
              <br />
              with <em>listening.</em>
            </h2>
          </div>
          <p>
            The tools and medium can change. Clear questions, honest feedback,
            and care for the final detail give the work a steadier direction.
          </p>
        </div>
        <div className="collaboration__grid">
          {principles.map((principle) => (
            <article className="collaboration-card" key={principle.number}>
              <span className="collaboration-card__number">
                {principle.number}
              </span>
              <span className="collaboration-card__mark" aria-hidden="true">
                ✳
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
        <div className="collaboration__foot">
          <span>CLARITY / OPENNESS / CARE</span>
          <a className="text-link text-link--ink" href="#contact">
            START WITH A CONVERSATION <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

function SonuLab() {
  const [mode, setMode] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const active = labModes[mode];
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({
      x: Math.max(-1, Math.min(1, x)),
      y: Math.max(-1, Math.min(1, y)),
    });
  };
  const resetTilt = () => setTilt({ x: 0, y: 0 });
  const markStyle = {
    "--tilt-x": `${tilt.x * 10}deg`,
    "--tilt-y": `${tilt.y * -8}deg`,
  } as CSSProperties;
  return (
    <section
      className="sonu-lab section-dark"
      id="sonu-lab"
      aria-labelledby="lab-title"
    >
      <div className="site-shell">
        <div className="sonu-lab__heading">
          <span className="eyebrow eyebrow--lime">
            THE SONU LAB / A LITTLE ROOM TO EXPERIMENT
          </span>
          <h2 className="display-heading" id="lab-title">
            Think in layers.
            <br />
            <em>Make them move.</em>
          </h2>
          <p>
            Not another case study. A small visual system that responds to
            you—where focus, form, and motion become part of the same mark.
          </p>
        </div>
        <div
          className={`lab-stage lab-stage--${active.label.toLowerCase()}`}
          ref={stageRef}
          onPointerMove={onPointerMove}
          onPointerLeave={resetTilt}
          style={markStyle}
          data-cursor="MOVE"
        >
          <div className="lab-stage__grid" />
          <div className="lab-stage__ruler lab-stage__ruler--top">
            X / 000 — 100 / SONU — STUDY
          </div>
          <div className="lab-stage__ruler lab-stage__ruler--side">
            FRAME 01 / FIELD 03
          </div>
          <div className="lab-stage__frame lab-stage__frame--outer" />
          <div className="lab-stage__frame lab-stage__frame--inner" />
          <div className="lab-stage__orbit lab-stage__orbit--one" />
          <div className="lab-stage__orbit lab-stage__orbit--two" />
          <div className="lab-stage__mark">
            <SONULogo />
          </div>
          <div className="lab-stage__ghost">SONU</div>
          <div className="lab-stage__word lab-stage__word--one">FORM</div>
          <div className="lab-stage__word lab-stage__word--two">FEEL</div>
          <div className="lab-stage__caption">
            <span>{active.label} / INTERACTIVE STUDY</span>
            <b>{active.title}</b>
            <small>{active.description}</small>
          </div>
          <span className="lab-stage__replace">
            CONCEPTUAL EXPERIMENT / NOT CLIENT WORK
          </span>
        </div>
        <div className="sonu-lab__controls">
          <div
            className="sonu-lab__modes"
            role="group"
            aria-label="SONU Lab visual modes"
          >
            {labModes.map((item, index) => (
              <button
                type="button"
                key={item.label}
                aria-pressed={index === mode}
                className={index === mode ? "is-active" : ""}
                onClick={() => setMode(index)}
              >
                <span>0{index + 1}</span>
                {item.label}
              </button>
            ))}
          </div>
          <p>
            MOVE YOUR POINTER ACROSS THE FRAME <span className="acid-dot" />{" "}
            TOUCH USERS: CHANGE THE MODE ABOVE
          </p>
        </div>
      </div>
    </section>
  );
}

function JournalSection() {
  const entries = getPublishedJournalEntries();
  return (
    <section
      className="journal-section section-light"
      id="journal"
      aria-labelledby="journal-section-title"
    >
      <div className="site-shell">
        <div className="journal-section__heading" data-reveal>
          <h2 className="display-heading" id="journal-section-title">
            Ideas worth
            <br />
            <em>keeping around.</em>
          </h2>
          <p>
            Five short field notes on product thinking, websites, imagery,
            motion, and making AI-assisted work transparent.
          </p>
        </div>
        <div className="journal-section__grid">
          {entries.map((article, index) => (
            <JournalArticleCard
              key={article.slug}
              article={article}
              index={index}
            />
          ))}
        </div>
        <div className="journal-section__foot">
          <span>
            {String(entries.length).padStart(2, "0")} NOTES / BY ABDULLAH · SONU
          </span>
          <Link className="text-link text-link--ink" href="/journal">
            READ THE JOURNAL <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [values, setValues] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
    website: "",
  });
  const update = (key: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (status !== "idle") {
      setStatus("idle");
      setMessage("");
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };
      if (!response.ok || !result.ok) {
        setStatus("error");
        setMessage(
          result.error || "The message was not delivered. Please try again.",
        );
        return;
      }
      setStatus("success");
      setMessage(result.message || "Your note was sent. Thank you.");
      setValues({
        name: "",
        email: "",
        projectType: "",
        budget: "",
        message: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setMessage(
        "A connection issue stopped the submission. It has not been marked as sent. Please try again.",
      );
    }
  };

  return (
    <form className="contact-form" id="contact-form" onSubmit={submit}>
      <div className="contact-form__top">
        <span>01—05 / PROJECT NOTE</span>
        <span>
          REQUIRED FIELDS MARKED <i>*</i>
        </span>
      </div>
      <div className="contact-form__grid">
        <label>
          <span>
            YOUR NAME <i>*</i>
          </span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="How should I call you?"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            maxLength={120}
            required
          />
        </label>
        <label>
          <span>
            EMAIL ADDRESS <i>*</i>
          </span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            maxLength={254}
            required
          />
        </label>
        <label className="contact-form__select">
          <span>
            PROJECT TYPE <i>*</i>
          </span>
          <select
            name="projectType"
            value={values.projectType}
            onChange={(event) => update("projectType", event.target.value)}
            required
          >
            <option value="" disabled>
              Select a direction
            </option>
            {PROJECT_TYPES.map((type) => (
              <option value={type} key={type}>
                {type}
              </option>
            ))}
          </select>
          <ChevronIcon />
        </label>
        <label>
          <span>
            BUDGET <small>OPTIONAL</small>
          </span>
          <input
            name="budget"
            type="text"
            placeholder="A range or ‘to discuss’"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
            maxLength={120}
          />
        </label>
      </div>
      <label className="contact-form__message">
        <span>
          TELL ME A LITTLE ABOUT IT <i>*</i>
        </span>
        <textarea
          name="message"
          rows={4}
          placeholder="What are you thinking about making?"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          maxLength={5000}
          required
        />
      </label>
      <label className="contact-form__honeypot" aria-hidden="true">
        Leave this field empty
        <input
          name="website"
          type="text"
          autoComplete="off"
          tabIndex={-1}
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </label>
      <div className="contact-form__bottom">
        <button
          className="button button--lime"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "SENDING NOTE…" : "SEND PROJECT NOTE"}{" "}
          <ArrowIcon />
        </button>
        <span>
          DELIVERY IS ONLY CONFIRMED AFTER THE EMAIL SERVICE ACCEPTS IT.
        </span>
      </div>
      <p
        className={`contact-form__status contact-form__status--${status}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
      <div className="contact-form__direct">
        <span>DIRECT EMAIL</span>
        {CONTACT_EMAIL ? (
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL} ↗</a>
        ) : (
          <b>ADD A VERIFIED EMAIL BEFORE LAUNCH</b>
        )}
      </div>
    </form>
  );
}

function SocialLinks() {
  return (
    <div className="social-links">
      {SOCIAL_LINKS.map((link) =>
        link.href ? (
          <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
            {link.label} <ArrowIcon />
          </a>
        ) : (
          <span key={link.label}>{link.label} / ADD URL</span>
        ),
      )}
    </div>
  );
}

function ContactAndFooter() {
  return (
    <>
      <section
        className="contact section-dark"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="site-shell">
          <div className="contact__layout">
            <div className="contact__intro">
              <span className="eyebrow eyebrow--lime">
                HAVE SOMETHING IN MIND?
              </span>
              <h2 className="contact__title" id="contact-title">
                Let&apos;s make
                <br />
                something
                <br />
                <em>worth looking at.</em>
              </h2>
              <p>
                A digital product, a website, or an idea that needs a stronger
                visual story. Tell me where you&apos;re starting.
              </p>
              <a
                className="text-link text-link--light"
                href="#contact-form"
                data-cursor="LET’S TALK"
              >
                START A PROJECT <ArrowIcon />
              </a>
            </div>
            <ContactForm />
          </div>
          <div className="contact__social">
            <span>ELSEWHERE / ADD VERIFIED PROFILES</span>
            <SocialLinks />
          </div>
        </div>
      </section>
      <footer className="site-footer section-dark">
        <div className="site-shell">
          <div className="site-footer__top">
            <div>
              <span>ABDULLAH / SONU</span>
              <p>
                Digital experiences.
                <br />
                Visual stories. Creative thinking.
              </p>
            </div>
            <a href="#home" className="site-footer__top-link">
              BACK TO TOP ↑
            </a>
          </div>
          <div className="site-footer__wordmark">
            <span>INDEPENDENT / MULTIDISCIPLINARY / HUMAN</span>
            <SONULogo />
          </div>
          <div className="site-footer__bottom">
            <div className="site-footer__signature">
              <SONUSymbol />
              <span>
                © {new Date().getFullYear()} ABDULLAH / SONU
                <br />
                ALL RIGHTS RESERVED
              </span>
            </div>
            <nav aria-label="Footer navigation">
              <a href="#work">WORK</a>
              <a href="#about">ABOUT</a>
              <a href="#journal">JOURNAL</a>
              <a href="#contact">CONTACT</a>
            </nav>
            <span>IDEA → EXPERIENCE → FRAME</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const finePointer = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)",
    );
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches || !ref.current) return;
    const cursor = ref.current;
    document.documentElement.classList.add("has-cursor");
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        cursor.style.left = `${event.clientX}px`;
        cursor.style.top = `${event.clientY}px`;
        frame = 0;
      });
    };
    const over = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const explicit = target?.closest<HTMLElement>("[data-cursor]") || null;
      const interactive =
        target?.closest<HTMLElement>('a, button, [role="button"]') || null;
      const element = explicit || interactive;
      if (!element) {
        cursor.classList.remove("is-active");
        return;
      }
      cursor.dataset.label =
        explicit?.dataset.cursor ||
        (element.tagName === "A" ? "OPEN" : "SELECT");
      cursor.classList.add("is-active");
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.classList.remove("has-cursor");
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="custom-cursor" ref={ref} aria-hidden="true" />;
}

export default function PortfolioExperience() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const elements = navigation
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.14, rootMargin: "0px 0px -4% 0px" },
    );
    document
      .querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header active={active} />
      <main id="main">
        <Hero />
        <FeaturedWork />
        <WorkArchive />
        <Identity />
        <DisciplineTicker />
        <Capabilities />
        <BehindFrame />
        <Collaboration />
        <SonuLab />
        <FrameLab />
        <CreativePlayground />
        <JournalSection />
      </main>
      <ContactAndFooter />
      <CustomCursor />
    </>
  );
}
