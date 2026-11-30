import type { ArtworkKind } from "@/lib/projects";

type ProjectArtworkProps = {
  kind: ArtworkKind;
  className?: string;
  label?: string;
};

/** Original vector-style concept artwork used throughout the SONU portfolio. */
export function ProjectArtwork({
  kind,
  className = "",
  label = "SONU / CONCEPT STUDY",
}: ProjectArtworkProps) {
  return (
    <div
      className={`project-art project-art--${kind} ${className}`.trim()}
      aria-hidden="true"
    >
      <span className="project-art__stamp">
        <i />
        {label}
      </span>
      {kind === "interface" && (
        <div className="art-interface">
          <div className="art-interface__top">
            <span>EVERYDAY / WORKSPACE</span>
            <b>WEEK 04</b>
          </div>
          <div className="art-interface__body">
            <div className="art-interface__side">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="art-interface__main">
              <small>TODAY / 4 PROJECTS</small>
              <strong>
                Make room for
                <br />
                <em>real work.</em>
              </strong>
              <div className="art-interface__rows">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="art-interface__action">
                OPEN WEEKLY PLAN <b>↗</b>
              </div>
            </div>
          </div>
        </div>
      )}
      {kind === "product" && (
        <div className="art-product">
          <span className="art-product__index">PAUSE / PRODUCT FLOW</span>
          <div className="art-product__orbit" />
          <div className="art-product__circle">
            <b>02</b>
            <i />
          </div>
          <div className="art-product__copy">
            <small>WEEKLY RHYTHM</small>
            <strong>
              Plan less.
              <br />
              <em>Make space.</em>
            </strong>
            <span>FOCUS / 2026</span>
          </div>
        </div>
      )}
      {kind === "website" && (
        <div className="art-website">
          <div className="art-website__top">
            <span>PLAIN SIGHT / PRODUCT PAGE</span>
            <span>SAAS / 2026</span>
          </div>
          <div className="art-website__title">
            <small>TEAM WORKSPACE / OVERVIEW</small>
            <strong>
              Make the
              <br />
              <em>complex</em> clear.
            </strong>
            <span>ONE PAGE / ONE PROMISE</span>
          </div>
          <div className="art-website__frame">
            <i />
            <i />
            <i />
            <b>WEEKLY WORKSPACE</b>
          </div>
          <div className="art-website__bottom">
            PRODUCT / SAAS <span>STORY / 01</span>
          </div>
        </div>
      )}
      {kind === "development" && (
        <div className="art-development">
          <div className="art-development__browser">
            <i />
            <i />
            <i />
            <span>THE LOCAL / DIGITAL STUDIO</span>
          </div>
          <div className="art-development__layout">
            <small>RESPONSIVE / THREE BREAKPOINTS</small>
            <strong>
              One idea
              <br />
              on every
              <br />
              <em>screen.</em>
            </strong>
            <div className="art-development__rows">
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="art-development__mobile">
            <span>MENU / MOBILE</span>
            <b />
            <i />
            <i />
          </div>
        </div>
      )}
      {kind === "photography" && (
        <div className="art-photography">
          <span className="art-photography__top">
            LIGHT, HELD / STILL-LIFE STUDY
          </span>
          <div className="art-photography__beam" />
          <div className="art-photography__shape">
            <i />
            <b />
          </div>
          <div className="art-photography__caption">
            <strong>
              Glass catches
              <br />
              <em>the light.</em>
            </strong>
            <span>OLIVE / STONE / AMBER</span>
          </div>
          <span className="art-photography__cross">+</span>
        </div>
      )}
      {kind === "ugc" && (
        <div className="art-ugc">
          <div className="art-ugc__frame">
            <span>NO SCRIPT / FORMAT STUDY</span>
            <strong>
              A story
              <br />
              without
              <br />
              <em>borrowed trust.</em>
            </strong>
            <i>FICTIONAL SCENE — NOT A TESTIMONIAL</i>
            <b>▶</b>
          </div>
          <div className="art-ugc__filmstrip">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
      {kind === "motion" && (
        <div className="art-motion">
          <span className="art-motion__top">AFTERIMAGE / 00:06</span>
          <div className="art-motion__line" />
          <strong>
            MOVE<span>.</span>
          </strong>
          <span className="art-motion__bottom">TYPE / PACE / PAUSE</span>
          <i className="art-motion__ghost">PAUSE</i>
        </div>
      )}
    </div>
  );
}
