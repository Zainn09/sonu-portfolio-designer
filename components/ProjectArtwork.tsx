import type { ArtworkKind } from "@/lib/projects";

type ProjectArtworkProps = {
  kind: ArtworkKind;
  className?: string;
  label?: string;
};

/** Art-directed visual slots: placeholders are visibly labeled, never presented as client work. */
export function ProjectArtwork({
  kind,
  className = "",
  label = "MEDIA SLOT / REPLACE",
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
            <span>INTERFACE STUDY / STRUCTURE</span>
            <b>SONU / CONCEPT</b>
          </div>
          <div className="art-interface__body">
            <div className="art-interface__side">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="art-interface__main">
              <small>HIERARCHY / FLOW</small>
              <strong>
                One clear
                <br />
                <em>next step.</em>
              </strong>
              <div className="art-interface__rows">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="art-interface__action">
                COMPONENT / SLOT <b>↗</b>
              </div>
            </div>
          </div>
        </div>
      )}
      {kind === "product" && (
        <div className="art-product">
          <span className="art-product__index">PRODUCT / EXPERIENCE</span>
          <div className="art-product__orbit" />
          <div className="art-product__circle">
            <b>01</b>
            <i />
          </div>
          <div className="art-product__copy">
            <small>PRODUCT THINKING</small>
            <strong>
              Make the
              <br />
              <em>useful feel.</em>
            </strong>
            <span>VISUAL / CONCEPT SLOT</span>
          </div>
        </div>
      )}
      {kind === "website" && (
        <div className="art-website">
          <div className="art-website__top">
            <span>WEBSITE / PAGE STUDY</span>
            <span>LAYOUT / SLOT</span>
          </div>
          <div className="art-website__title">
            <small>PRODUCT WEBSITE / CONCEPT</small>
            <strong>
              A clearer
              <br />
              <em>way through.</em>
            </strong>
            <span>MESSAGING / TO BE REPLACED</span>
          </div>
          <div className="art-website__frame">
            <i />
            <i />
            <i />
            <b>SCREEN / PLACEHOLDER</b>
          </div>
          <div className="art-website__bottom">
            PAGE STRUCTURE <span>RESPONSIVE DESIGN / SLOT</span>
          </div>
        </div>
      )}
      {kind === "development" && (
        <div className="art-development">
          <div className="art-development__browser">
            <i />
            <i />
            <i />
            <span>DEVELOPMENT / PREVIEW SLOT</span>
          </div>
          <div className="art-development__layout">
            <small>BUILD / RESPONSIVE</small>
            <strong>
              Designed
              <br />
              to work
              <br />
              <em>everywhere.</em>
            </strong>
            <div className="art-development__rows">
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="art-development__mobile">
            <span>MOBILE / SLOT</span>
            <b />
            <i />
            <i />
          </div>
        </div>
      )}
      {kind === "photography" && (
        <div className="art-photography">
          <span className="art-photography__top">
            PRODUCT IMAGE / ART DIRECTION SLOT
          </span>
          <div className="art-photography__beam" />
          <div className="art-photography__shape">
            <i />
            <b />
          </div>
          <div className="art-photography__caption">
            <strong>
              Light finds
              <br />
              <em>the form.</em>
            </strong>
            <span>REPLACE WITH ORIGINAL PHOTOGRAPH</span>
          </div>
          <span className="art-photography__cross">+</span>
        </div>
      )}
      {kind === "ugc" && (
        <div className="art-ugc">
          <div className="art-ugc__frame">
            <span>AI-ASSISTED VISUAL / CONCEPT</span>
            <strong>
              Story
              <br />
              in a <em>second.</em>
            </strong>
            <i>FORMAT STUDY — NOT A TESTIMONIAL</i>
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
          <span className="art-motion__top">TYPE / PACE / FEELING</span>
          <div className="art-motion__line" />
          <strong>
            MOVE<span>.</span>
          </strong>
          <span className="art-motion__bottom">
            MOTION STUDY / REPLACE WITH APPROVED EDIT
          </span>
          <i className="art-motion__ghost">FRAME</i>
        </div>
      )}
    </div>
  );
}
