import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, Layers3, ShieldCheck, Target, Wrench, Lightbulb, Flag } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getPortfolioData } from "@/lib/data";
import type { Project } from "@/lib/types";
import { fallbackProjects } from "@/lib/data";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

async function getProject(slug: string): Promise<Project | null> {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    try {
      const supabase = await createClient();
      const { data } = await supabase.from("portfolio_projects").select("*").eq("slug", slug).eq("published", true).maybeSingle();
      if (data) {
        const curated = fallbackProjects.find(project => project.slug === slug);
        return {
          ...curated,
          ...data,
          architecture_summary: data.architecture_summary ?? curated?.architecture_summary,
          evidence_notes: data.evidence_notes ?? curated?.evidence_notes
        } as Project;
      }
    } catch { /* Preserve the existing local fallback when Supabase is unavailable. */ }
  }
  const { projects } = await getPortfolioData();
  return projects.find(project => project.slug === slug && project.published) ?? fallbackProjects.find(project => project.slug === slug && project.published) ?? null;
}

function projectStatus(slug: string) {
  if (slug === "onecore-digital-hub") return { label: "In active development", note: "Selected foundations and workflows are implemented; the wider product is still being developed and verified." };
  if (slug === "peachcar") return { label: "Live site · inventory pending", note: "The deployed catalogue responds, but no vehicle records were present during the last recorded review." };
  if (slug === "civictrack-kenya") return { label: "Academic proposal stage", note: "A final-year project concept and requirements direction, not a deployed application." };
  return { label: "Project status", note: "See the project description for the current scope and verified progress." };
}

const storySections = [
  { key: "problem" as const, number: "01", label: "THE CHALLENGE", title: "The problem", icon: Target },
  { key: "role_and_contributions" as const, number: "02", label: "MY CONTRIBUTION", title: "My role & work", icon: Wrench },
  { key: "challenges_and_solutions" as const, number: "03", label: "ENGINEERING DECISIONS", title: "Challenges & decisions", icon: Lightbulb },
  { key: "outcomes" as const, number: "04", label: "RESULTS & STATUS", title: "What this demonstrates", icon: Flag }
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  return project ? {
    title: project.title + " | Project case study",
    description: project.summary,
    openGraph: { title: project.title + " | NEXORA", description: project.summary, images: project.image_url ? [project.image_url] : [] },
    twitter: { card: "summary_large_image", title: project.title + " | NEXORA", description: project.summary }
  } : { title: "Project not found | NEXORA" };
}

export default async function ProjectCaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  const status = projectStatus(project.slug);
  const hasScreenshots = Boolean(project.image_url || project.gallery_urls?.length);
  const sourceRepository = project.repo_url || (project.slug === "onecore-digital-hub" ? "https://github.com/kiiplangatemanuel-bit/onecore-digital-hub" : project.slug === "peachcar" ? "https://github.com/kiiplangatemanuel-bit/peachcar" : "");
  const liveProjectUrl = project.live_url || (project.slug === "onecore-digital-hub" ? "https://onecorebos.vercel.app/" : project.slug === "peachcar" ? "https://peachcar.vercel.app/" : "");

  return <main className="nexora-case-page">
    <div className="nexora-case-shell">
      <nav className="nexora-case-nav" aria-label="Case study navigation">
        <Link className="nexora-case-brand" href="/"><span className="nexora-mark" aria-hidden="true">N</span><span>NEXORA</span><small>by Emanuel Kirui</small></Link>
        <Link className="nexora-back-link" href="/#work"><ArrowLeft size={15}/> All projects</Link>
      </nav>

      <header className="nexora-case-hero">
        <div className="nexora-case-kicker"><span/> PROJECT CASE STUDY <i/> {project.featured ? "FEATURED WORK" : "SELECTED WORK"}</div>
        <h1>{project.title}<span>.</span></h1>
        <p className="nexora-case-summary">{project.summary}</p>
        <div className="nexora-status-row"><span className="nexora-status-dot"/><strong>{status.label}</strong><span>{status.note}</span></div>
        <div className="nexora-case-actions">
          {liveProjectUrl && <a className="nexora-case-button primary" href={liveProjectUrl} target="_blank" rel="noreferrer">Visit live project <ExternalLink size={15}/></a>}
          {sourceRepository && <a className="nexora-case-button" href={sourceRepository} target="_blank" rel="noreferrer"><Github size={16}/> View source code <ArrowUpRight size={14}/></a>}
        </div>
        <div className="nexora-case-tech"><div className="nexora-case-label"><Layers3 size={14}/> TECHNOLOGY STACK</div><div className="nexora-case-tags">{project.technologies?.map(tag => <span key={tag}>{tag}</span>)}</div></div>
      </header>

      {project.image_url ? <figure className="nexora-case-cover"><Image src={project.image_url} alt={project.title + " project screenshot"} width={1440} height={810} unoptimized/><figcaption>Project image supplied through the portfolio content system.</figcaption></figure> : <div className="nexora-case-no-image"><div><span>PROJECT VISUAL</span><strong>{project.title}</strong><p>Verified screenshots have not been added to this case study yet.</p></div></div>}
      {project.gallery_urls?.length ? <div className="nexora-case-gallery">{project.gallery_urls.map((url, index) => <figure key={url + index}><Image src={url} alt={project.title + " project screenshot " + (index + 1)} width={900} height={560} unoptimized/></figure>)}</div> : null}

      <section className="nexora-case-overview">
        <div className="nexora-case-section-label">PROJECT OVERVIEW <i/></div>
        <div><h2>Context &<br/><span>purpose.</span></h2><p>{project.description || project.summary}</p></div>
      </section>

      {project.architecture_summary && <section className="nexora-case-overview nexora-case-architecture" aria-label="Architecture and implementation approach">
        <div className="nexora-case-section-label">ARCHITECTURE & IMPLEMENTATION <i/></div>
        <div><h2>How it is<br/><span>put together.</span></h2><p>{project.architecture_summary}</p></div>
      </section>}

      <section className="nexora-case-evidence" aria-label="Project evidence and links">
        <div className="nexora-case-section-label">ENGINEERING EVIDENCE <i/></div>
        <div className="nexora-evidence-grid">
          <article><span className="nexora-evidence-icon"><Github size={17}/></span><div><strong>Source repository</strong><p>{sourceRepository ? "A public source-code destination is available for review." : "A public source-code link has not been configured for this project."}</p>{sourceRepository && <a href={sourceRepository} target="_blank" rel="noreferrer">Inspect repository <ArrowUpRight size={14}/></a>}</div></article>
          <article><span className="nexora-evidence-icon"><ExternalLink size={17}/></span><div><strong>Live experience</strong><p>{liveProjectUrl ? "A deployed project link is available. Its current functionality and content should be assessed at the destination." : "No public live deployment is linked for this project."}</p>{liveProjectUrl && <a href={liveProjectUrl} target="_blank" rel="noreferrer">Open live project <ArrowUpRight size={14}/></a>}</div></article>
          <article><span className="nexora-evidence-icon"><Layers3 size={17}/></span><div><strong>Visual evidence</strong><p>{hasScreenshots ? "Screenshots are supplied through the portfolio content system." : "Screenshots have not yet been added. This page does not substitute illustrative mockups for product evidence."}</p></div></article>
        </div>
      </section>

      {project.evidence_notes?.length ? <section className="nexora-case-evidence-notes" aria-label="Evidence notes">
        <div className="nexora-case-section-label">VERIFICATION NOTES <i/></div>
        <ul>{project.evidence_notes.map(note => <li key={note}>{note}</li>)}</ul>
      </section> : null}

      <section className="nexora-case-story" aria-label="Project details">
        {storySections.map(section => {
          const value = project[section.key];
          if (!value) return null;
          const Icon = section.icon;
          return <article className="nexora-story-card" key={section.key}>
            <div className="nexora-story-meta"><span>{section.number}</span><Icon size={17}/><small>{section.label}</small></div>
            <div><h2>{section.title}</h2><p>{value}</p></div>
          </article>;
        })}
      </section>

      <aside className="nexora-case-integrity"><ShieldCheck size={18}/><div><strong>Evidence-first project reporting</strong><p>Descriptions reflect the documented scope and progress. No user, revenue, performance or adoption metrics are claimed unless independently recorded and verified.</p></div></aside>

      <footer className="nexora-case-footer"><Link href="/#work"><ArrowLeft size={14}/> Back to NEXORA projects</Link><span>© {new Date().getFullYear()} NEXORA by Emanuel Kirui</span><Link href="/#contact">Discuss a project <ArrowUpRight size={14}/></Link></footer>
    </div>
  </main>;
}
