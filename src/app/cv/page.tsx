import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, ArrowUpRight, BookOpen, BriefcaseBusiness, Code2, Github, Linkedin, Mail, Phone, ShieldCheck } from "lucide-react";
import { fallbackProjects, getPortfolioData } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";
import PrintCvButton from "@/components/print-cv-button";
import type { Certification, Experience } from "@/lib/types";

export const metadata: Metadata = {
  title: "Professional Profile & CV",
  description: "Professional profile, selected software projects, education and technical skills of Emanuel Kiplangat Kirui — independent software developer and founder of Kiplangat Software Solutions.",
  openGraph: { title: "Emanuel Kiplangat Kirui | NEXORA CV", description: "Professional profile, engineering projects, education and technical toolkit." }
};
export const dynamic = "force-dynamic";

export default async function CvPage() {
  const { profile, education, skills, projects } = await getPortfolioData();
  const recruiterEmail = profile.email || "kiiplangatemanuel@gmail.com";
  const recruiterPhone = profile.phone || "+254795565529";
  let experience: Experience[] = [];
  let certifications: Certification[] = [];
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    try {
      const supabase = await createClient();
      const [experienceResult, certificationResult] = await Promise.all([
        supabase.from("portfolio_experience").select("*").eq("published", true).order("sort_order"),
        supabase.from("portfolio_certifications").select("*").eq("published", true).order("sort_order")
      ]);
      experience = (experienceResult.data ?? []) as Experience[];
      certifications = (certificationResult.data ?? []) as Certification[];
    } catch { /* The profile remains usable if optional CMS collections are unavailable. */ }
  }
  // CMS records take precedence; curated public projects fill gaps without database writes.
  const catalogProjects = [
    ...projects,
    ...fallbackProjects.filter(defaultProject => !projects.some(project => project.slug === defaultProject.slug))
  ];
  const selectedProjects = catalogProjects.filter(project => project.published).slice(0, 4);
  const skillGroups = skills.reduce<Record<string, typeof skills>>((groups, skill) => {
    (groups[skill.category || "Technical skills"] ??= []).push(skill);
    return groups;
  }, {});

  return <main className="site-shell detail-page nexora-cv-page">
    <nav className="detail-nav cv-nav"><Link href="/"><ArrowLeft size={15}/> Back to NEXORA</Link><Link className="cv-brand" href="/"><span className="nexora-mark">N</span><strong>NEXORA</strong><small>by Emanuel Kirui</small></Link></nav>
    <header className="detail-hero cv-profile-hero">
      <div className="section-kicker">NEXORA / PROFESSIONAL PROFILE</div>
      <h1>{profile.full_name}</h1>
      <p className="detail-lead">Full-Stack Software Engineer · Graduate &amp; Entry-Level Opportunities · {profile.location || "Kenya"}</p>
      <p className="muted cv-profile-bio">{profile.bio}</p>
      <div className="cv-actions">
        {profile.resume_url && <a className="btn primary" href={profile.resume_url} target="_blank" rel="noreferrer"><ArrowDownToLine size={16}/> Download PDF CV</a>}
        <PrintCvButton/>
        <a className="btn secondary" href="#selected-work">View selected work <ArrowUpRight size={15}/></a>
      </div>
      {!profile.resume_url && <p className="cv-document-note">A separately uploaded PDF CV is not currently available. Use Print / Save as PDF to create a copy of this verified online profile.</p>}
    </header>

    <section className="cv-profile-links" aria-label="Professional links">
      <a href={"mailto:" + recruiterEmail}><Mail size={14}/> {recruiterEmail}</a>
      <a href={"tel:" + recruiterPhone}><Phone size={14}/> {recruiterPhone}</a>
      {profile.github_url && <a href={profile.github_url} target="_blank" rel="noreferrer"><Github size={14}/> GitHub</a>}
      {profile.linkedin_url && <a href={profile.linkedin_url} target="_blank" rel="noreferrer"><Linkedin size={14}/> LinkedIn</a>}
      {profile.website_url && <a href={profile.website_url} target="_blank" rel="noreferrer">Website <ArrowUpRight size={13}/></a>}
    </section>

    <section className="section cv-section">
      <div className="section-kicker">01 / PROFESSIONAL SUMMARY</div>
      <h2>Focus & direction</h2>
      <div className="cv-summary-grid">
        <article><Code2 size={19}/><h3>Software development</h3><p>Professional websites, web applications, backend APIs and database-driven systems.</p></article>
        <article><BriefcaseBusiness size={19}/><h3>Independent practice</h3><p>Founder of Kiplangat Software Solutions, developing practical software projects and building experience through hands-on engineering.</p></article>
        <article><BookOpen size={19}/><h3>Continuous learning</h3><p>Current interests include Java and Spring Boot, AI integration, cloud technologies and maintainable software architecture.</p></article>
      </div>
    </section>

    <section className="section cv-section cv-opportunity-preferences">
      <div className="section-kicker">02 / OPPORTUNITY PREFERENCES</div>
      <h2>Graduate &amp; entry-level opportunities</h2>
      <div className="cv-opportunity-grid">
        <article><strong>Markets</strong><span>Kenya and international</span></article>
        <article><strong>Work arrangements</strong><span>Remote, hybrid and on-site</span></article>
        <article><strong>Relocation</strong><span>Open to relocation for a suitable role</span></article>
        <article><strong>Target roles</strong><span>Graduate and junior full-stack software engineering</span></article>
      </div>
      <p className="muted">Interested in graduate programmes, junior engineering roles, interviews and technical assessment opportunities.</p>
      <Link className="btn secondary" href="/recruitment">Open recruiter profile <ArrowUpRight size={14}/></Link>
    </section>

    <section className="section cv-section" id="selected-work">
      <div className="section-kicker">02 / SELECTED ENGINEERING WORK</div>
      <h2>Projects & practical experience</h2>
      <p className="cv-section-intro">Explore each case study, inspect the source repositories and open live deployments where available.</p>
      <div className="cv-project-list">
        {selectedProjects.map(project => {
          const sourceRepository = project.repo_url || (project.slug === "onecore-digital-hub" ? "https://github.com/kiiplangatemanuel-bit/onecore-digital-hub" : project.slug === "peachcar" ? "https://github.com/kiiplangatemanuel-bit/peachcar" : "");
          const liveProjectUrl = project.slug === "onecore-digital-hub" ? "https://onecorebos.vercel.app/" : project.slug === "peachcar" ? "https://peachcar.vercel.app/" : project.live_url || "";
          return <article className="cv-project-item" key={project.id}>
            <div>
              <span className="cv-project-status">{project.slug === "civictrack-kenya" ? "ACADEMIC PROPOSAL" : project.slug === "onecore-digital-hub" ? "IN DEVELOPMENT" : project.slug === "peachcar" ? "LIVE SITE · INVENTORY PENDING" : "PROJECT"}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="tags">{project.technologies?.map(technology => <span className="tag" key={technology}>{technology}</span>)}</div>
              <div className="cv-project-actions">
                <Link href={"/projects/" + project.slug}>Case study <ArrowUpRight size={14}/></Link>
                {sourceRepository && <a href={sourceRepository} target="_blank" rel="noreferrer"><Github size={14}/> Repository <ArrowUpRight size={13}/></a>}
                {liveProjectUrl && <a href={liveProjectUrl} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={13}/></a>}
              </div>
              <div className="cv-print-evidence-links">
                {sourceRepository && <span>Source: {sourceRepository}</span>}
                {liveProjectUrl && <span>Live: {liveProjectUrl}</span>}
                <span>Case study: /projects/{project.slug}</span>
              </div>
            </div>
          </article>;
        })}
      </div>
      <p className="cv-evidence-note"><ShieldCheck size={15}/> Project descriptions reflect documented scope and status. Academic proposals and works in progress are identified clearly; no unverified employment or business performance metrics are claimed.</p>
    </section>

    <section className="section cv-section">
      <div className="section-kicker">03 / EXPERIENCE</div>
      <h2>Professional & project experience</h2>
      {experience.length ? experience.map(item => <article className="timeline-item" key={item.id}><div className="timeline-date">{item.start_date || "Experience"} — {item.end_date || "Present"}</div><div><h3>{item.role}</h3><p className="timeline-org">{item.organization}</p><p className="muted">{item.description}</p></div><BriefcaseBusiness size={18}/></article>) : <article className="cv-founder-entry"><div className="cv-project-status">INDEPENDENT SOFTWARE DEVELOPMENT</div><h3>Founder · Kiplangat Software Solutions</h3><p>Independent software development practice focused on websites, backend systems and practical digital solutions. Selected work is documented in the project case studies above.</p><small>Founder role; not presented as salaried employment.</small></article>}
    </section>

    <section className="section cv-section">
      <div className="section-kicker">04 / EDUCATION</div>
      <h2>Academic background</h2>
      {education.map(item => <article className="timeline-item" key={item.id}><div className="timeline-date">{item.start_year || "Undergraduate"} — {item.end_year || "Present"}</div><div><h3>{item.qualification}</h3><p className="timeline-org">{item.institution}</p>{item.details && <p className="muted">{item.details}</p>}</div><BookOpen size={18}/></article>)}
    </section>

    <section className="section cv-section">
      <div className="section-kicker">05 / TECHNICAL TOOLKIT</div>
      <h2>Skills & technologies</h2>
      <p className="muted">Grouped by the categories maintained in the portfolio content system.</p>
      <div className="cv-skill-groups">{Object.entries(skillGroups).map(([category, items]) => <article className="cv-skill-group" key={category}><h3>{category}</h3><div className="tags">{items.map(skill => <span className="tag" key={skill.id}>{skill.name}{skill.proficiency ? " · " + skill.proficiency : ""}</span>)}</div></article>)}</div>
    </section>

    {certifications.length > 0 && <section className="section cv-section">
      <div className="section-kicker">06 / VERIFIED CREDENTIALS</div><h2>Certifications</h2>
      <div className="cv-cert-grid">{certifications.map(item => <article key={item.id}><ShieldCheck size={17}/><div><h3>{item.name}</h3><p>{item.issuer}{item.issue_date ? " · " + item.issue_date : ""}</p>{item.description && <small>{item.description}</small>}{item.credential_url && <a href={item.credential_url} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight size={13}/></a>}</div></article>)}</div>
    </section>}

    <footer className="cv-footer"><span>NEXORA by Emanuel Kirui</span><span>Professional profile · Kenya</span><Link href="/">Return to portfolio <ArrowUpRight size={14}/></Link></footer>
  </main>;
}
