import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, ChevronIcon } from "@/components/Icons";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { SONULogo } from "@/components/SONULogo";
import { getProject, projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project frame not found" };
  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: SITE_URL ? { canonical: `/work/${project.slug}` } : undefined,
    openGraph: {
      title: `${project.title} | SONU`,
      description: project.seoDescription,
      type: "article",
      ...(SITE_URL
        ? {
            url: `${SITE_URL}/work/${project.slug}`,
            images: [
              {
                url: "/images/sonu-hero-poster.webp",
                alt: `${project.title}, a self-initiated design concept by SONU`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.seoTitle} | SONU`,
      description: project.seoDescription,
      ...(SITE_URL
        ? {
            images: [
              {
                url: "/images/sonu-hero-poster.webp",
                alt: `${project.title}, a self-initiated design concept by SONU`,
              },
            ],
          }
        : {}),
    },
  };
}

const sectionTitles = [
  ["01", "Overview", "overview"],
  ["02", "Objective", "objective"],
  ["03", "Challenge", "challenge"],
  ["04", "Direction", "direction"],
  ["05", "Process", "process"],
  ["06", "Execution", "execution"],
  ["07", "Final work", "finalWork"],
  ["08", "Result", "result"],
] as const;

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.seoDescription,
    genre: project.discipline,
    creator: { "@type": "Person", name: "Abdullah", alternateName: "SONU" },
    dateModified: project.updatedAt,
    isAccessibleForFree: true,
    ...(SITE_URL ? { url: `${SITE_URL}/work/${project.slug}` } : {}),
  };

  return (
    <main className="work-detail">
      <header className="work-header">
        <div className="site-shell work-header__inner">
          <Link href="/" aria-label="SONU home">
            <SONULogo />
          </Link>
          <nav aria-label="Project navigation">
            <Link href="/#work">WORK</Link>
            <Link href="/#about">ABOUT</Link>
            <Link href="/journal">JOURNAL</Link>
            <Link href="/#contact">CONTACT</Link>
          </nav>
        </div>
      </header>
      <div className="site-shell">
        <div className="work-detail__crumb">
          <Link href="/#work">
            <ChevronIcon className="icon-flip" /> ALL WORK
          </Link>
          <span>PROJECT {project.number}</span>
        </div>
        <section className="work-detail__hero" aria-labelledby="project-title">
          <div className="work-detail__hero-copy">
            <span className="eyebrow">
              {project.discipline} / PERSONAL CONCEPT
            </span>
            <h1 id="project-title">
              {project.title}
              <em>.</em>
            </h1>
            <p>{project.description}</p>
            <div className="work-detail__meta">
              <span>{project.note}</span>
              <span>YEAR / {project.year}</span>
            </div>
          </div>
          <div className="work-detail__hero-visual">
            <ProjectArtwork
              kind={project.artwork}
              label="SELF-INITIATED VISUAL STUDY"
            />
          </div>
        </section>
        <div className="work-detail__facts">
          <div>
            <span>DISCIPLINE</span>
            <b>{project.discipline}</b>
          </div>
          <div>
            <span>ROLE</span>
            <b>{project.role}</b>
          </div>
          <div>
            <span>DELIVERABLES</span>
            <b>{project.deliverables}</b>
          </div>
          <div>
            <span>STATUS</span>
            <b>SELF-INITIATED CONCEPT</b>
          </div>
        </div>
        <div className="work-detail__notice">
          <i className="acid-dot" />
          <p>
            A self-initiated concept study by Abdullah / SONU—not a client
            commission. The exploration is shared as design work; no commercial
            or performance outcomes are claimed.
          </p>
        </div>
        <div className="work-detail__body">
          <aside className="work-detail__toc">
            <span>IN THIS CONCEPT</span>
            <ol>
              {sectionTitles.map(([number, title, key]) => (
                <li key={key}>
                  <a href={`#${key}`}>
                    {number} / {title}
                  </a>
                </li>
              ))}
            </ol>
          </aside>
          <div className="work-detail__sections">
            {sectionTitles.map(([number, title, key]) => (
              <section className="work-detail__section" id={key} key={key}>
                <span className="work-detail__section-no">{number}</span>
                <div>
                  <h2>{title}</h2>
                  <p>{project[key]}</p>
                  {key === "finalWork" && (
                    <div className="work-detail__media-slot">
                      <ProjectArtwork
                        kind={project.artwork}
                        label="FINAL CONCEPT / SONU STUDY"
                      />
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
        <div className="work-detail__next">
          <div>
            <span className="eyebrow">THE THROUGH-LINE</span>
            <h2>
              One name.
              <br />
              <em>Many ways to make.</em>
            </h2>
          </div>
          <div>
            <Link className="button button--ink" href="/#work">
              BACK TO WORK <ArrowIcon />
            </Link>
            <p>
              <Link href="/#contact">
                HAVE A PROJECT IN MIND? START A CONVERSATION ↗
              </Link>
            </p>
          </div>
        </div>
      </div>
      <footer className="work-detail__footer">
        <div className="site-shell">
          <span>ABDULLAH / SONU</span>
          <span>DESIGN × DIGITAL × MOTION</span>
          <Link href="/">BACK TO SONU ↗</Link>
        </div>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
