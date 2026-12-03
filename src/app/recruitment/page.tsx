import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, Code2, Download, Github, Linkedin, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { fallbackProjects, getPortfolioData } from "@/lib/data";
import "./recruitment.css";
import TrackedAnchor from "@/components/tracked-anchor";

export const metadata: Metadata = {
  title: "Graduate Full-Stack Engineering Profile",
  description: "Recruiter-focused profile, education, engineering evidence and contact details for Emanuel Kirui."
};
export const dynamic = "force-dynamic";

const careerFocus = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Responsive interfaces"] },
  { title: "Backend", items: ["Java", "Spring Boot", "REST API design", "Server-side application logic"] },
  { title: "Data & delivery", items: ["PostgreSQL", "Supabase", "Relational data", "Cloud deployment"] },
  { title: "Emerging focus", items: ["AI integration", "Cloud engineering", "Automated testing"] }
];

function projectStage(slug: string) {
  if (slug === "onecore-digital-hub") return "In development";
  if (slug === "peachcar") return "Live website · Public inventory pending";
  if (slug === "civictrack-kenya") return "Academic proposal";
  return "Project status described in its case study";
}

export default async function RecruitmentProfilePage() {
  const { profile, education, skills, projects } = await getPortfolioData();
  const allProjects = [...projects, ...fallbackProjects.filter(item => !projects.some(project => project.slug === item.slug))];
  const selectedProjects = allProjects.filter(project => project.published).sort((a,b) => a.sort_order-b.sort_order);
  const primaryEducation = education[0];
  const linkedin = profile.linkedin_url || "https://www.linkedin.com/in/emanuel-kirui-77abb8312/";
  const github = profile.github_url || "https://github.com/kiiplangatemanuel-bit";
  const recruiterEmail = profile.email || "kiiplangatemanuel@gmail.com";
  const recruiterPhone = profile.phone || "+254795565529";
  const curatedLiveUrls: Record<string, string> = { "onecore-digital-hub": "https://onecorebos.vercel.app/", peachcar: "https://peachcar.vercel.app/" };
  const curatedRepositories: Record<string, string> = { "onecore-digital-hub": "https://github.com/kiiplangatemanuel-bit/onecore-digital-hub", peachcar: "https://github.com/kiiplangatemanuel-bit/peachcar" };

  return <main className="nexora-recruitment">
    <nav className="nexora-recruitment-nav">
      <Link href="/opportunities"><ArrowLeft size={15}/> Opportunity desk</Link>
      <Link href="/"><strong>NEXORA</strong><small>by Emanuel Kirui</small></Link>
      <Link href="/cv">Full CV <ArrowUpRight size={14}/></Link>
    </nav>

    <header className="nexora-recruitment-hero">
      <div className="nexora-recruitment-kicker">NEXORA / INTERNATIONAL GRADUATE PROFILE</div>
      <p className="nexora-recruitment-availability">{(profile.availability_status || "Open to suitable graduate and entry-level opportunities").toUpperCase()}</p>
      <h1>{profile.full_name}</h1>
      <h2>Full-Stack Software Engineer</h2>
      <p className="nexora-recruitment-lead">I design and build practical web applications across frontend interfaces, backend services and database-driven workflows. My current direction combines React, Next.js, TypeScript, Java and Spring Boot, supported by PostgreSQL, cloud deployment and AI integration. I approach engineering through clear requirements, maintainable implementation, testing and demonstrable project evidence.</p>
      <div className="nexora-recruitment-meta"><span><MapPin size={14}/> {profile.location || "Kenya"}</span><span><BookOpen size={14}/> BSc Information Technology · Expected 2027</span><span>Kenya &amp; international opportunities</span></div>
      <div className="nexora-recruitment-actions">
        <TrackedAnchor className="nexora-recruitment-primary" href="/cv" eventName="Recruiter CV Opened"><Download size={16}/> View / print CV</TrackedAnchor>
        <TrackedAnchor href={github} target="_blank" rel="noreferrer" eventName="Recruiter GitHub Clicked"><Github size={16}/> GitHub</TrackedAnchor>
        <TrackedAnchor href={linkedin} target="_blank" rel="noreferrer" eventName="Recruiter LinkedIn Clicked"><Linkedin size={16}/> LinkedIn</TrackedAnchor>
      </div>
    </header>

    <section className="nexora-recruitment-section">
      <div className="nexora-recruitment-section-title"><span>01 / PROFESSIONAL SUMMARY</span><i/></div>
      <div className="nexora-recruitment-summary">
        <h2>Full-stack foundations.<br/><em>Evidence-led engineering.</em></h2>
        <div><p>I am a fourth-year Bachelor of Science in Information Technology student at Karatina University, expected to graduate in 2027, and an independent software developer. I build practical web applications by connecting frontend experiences, backend services and database-driven workflows. My current full-stack direction includes React, Next.js, TypeScript, Java, Spring Boot, REST APIs and PostgreSQL, with growing interests in AI integration and cloud technologies.</p><p>I am targeting graduate and entry-level full-stack software engineering opportunities. My work is presented with clear project stages and links to case studies and source repositories so employers can assess the implementation and discuss my contributions directly.</p></div>
      </div>
    </section>

    <section className="nexora-recruitment-section">
      <div className="nexora-recruitment-section-title"><span>02 / OPPORTUNITY PREFERENCES</span><i/></div>
      <div className="nexora-recruitment-preferences">
        <article><span>OPPORTUNITY LEVEL</span><strong>Graduate &amp; entry-level</strong><p>Graduate programmes, junior full-stack roles and early-career software engineering opportunities.</p></article>
        <article><span>TARGET MARKETS</span><strong>Kenya &amp; international</strong><p>Open to Kenyan employers and international teams recruiting early-career engineering talent.</p></article>
        <article><span>WORK ARRANGEMENTS</span><strong>Remote · Hybrid · On-site</strong><p>Open to suitable opportunities across all three work arrangements.</p></article>
        <article><span>RELOCATION</span><strong>Open to relocation</strong><p>Willing to discuss relocation for a suitable role and employer-supported process.</p></article>
      </div>
    </section>

    <section className="nexora-recruitment-section">
      <div className="nexora-recruitment-section-title"><span>03 / TECHNICAL DIRECTION</span><i/></div>
      <div className="nexora-recruitment-skills">
        {careerFocus.map(group => <article key={group.title}><h3>{group.title}</h3><div>{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}
      </div>
      {skills.length > 0 && <p className="nexora-recruitment-note">CMS-managed skills currently published on the portfolio: {skills.map(skill => skill.name + (skill.proficiency ? " ("+skill.proficiency+")" : "")).join(" · ")}.</p>}
    </section>

    <section className="nexora-recruitment-section">
      <div className="nexora-recruitment-section-title"><span>04 / ENGINEERING EVIDENCE</span><i/></div>
      <div className="nexora-recruitment-projects">
        {selectedProjects.map(project => <article key={project.slug}>
          <div className="nexora-recruitment-project-top"><span>{projectStage(project.slug)}</span><Code2 size={18}/></div>
          <h3>{project.title}</h3><p>{project.summary}</p>
          <div className="nexora-recruitment-tags">{project.technologies.slice(0,7).map(tag=><span key={tag}>{tag}</span>)}</div>
          <div className="nexora-recruitment-project-links">
            <TrackedAnchor href={"/projects/"+project.slug} eventName="Recruiter Project Case Study Opened" eventProperties={{project:project.slug}}>Case study <ArrowUpRight size={14}/></TrackedAnchor>
            {(curatedRepositories[project.slug] || project.repo_url) && <TrackedAnchor href={curatedRepositories[project.slug] || project.repo_url} target="_blank" rel="noreferrer" eventName="Recruiter Project Repository Clicked" eventProperties={{project:project.slug}}>Source code <Github size={14}/></TrackedAnchor>}
            {(curatedLiveUrls[project.slug] || project.live_url) && <TrackedAnchor href={curatedLiveUrls[project.slug] || project.live_url} target="_blank" rel="noreferrer" eventName="Recruiter Project Live Demo Clicked" eventProperties={{project:project.slug}}>Live project <ArrowUpRight size={14}/></TrackedAnchor>}
          </div>
        </article>)}
      </div>
      <p className="nexora-recruitment-note"><ShieldCheck size={15}/> Project stages are stated explicitly. OneCore is in development, Peachcar’s public inventory is pending, and CivicTrack Kenya remains an academic proposal.</p>
    </section>

    <section className="nexora-recruitment-section">
      <div className="nexora-recruitment-section-title"><span>05 / EDUCATION</span><i/></div>
      <article className="nexora-recruitment-education">
        <BookOpen size={20}/><div><h3>{primaryEducation?.qualification || "Bachelor of Science in Information Technology"}</h3><p>{primaryEducation?.institution || "Karatina University"}</p><span>{primaryEducation?.start_year || "2023"} – {primaryEducation?.end_year || "2027"} · Expected graduation 2027</span></div>
      </article>
    </section>

    <section className="nexora-recruitment-contact">
      <div><span className="nexora-recruitment-kicker">06 / RECRUITER CONTACT</span><h2>Let&apos;s discuss a graduate opportunity.</h2><p>For interviews, graduate programmes, junior roles or technical discussions, use the professional contact channels below.</p></div>
      <div className="nexora-recruitment-contact-links">
        <TrackedAnchor href={"mailto:"+recruiterEmail} eventName="Recruiter Email Clicked"><Mail size={16}/> {recruiterEmail}</TrackedAnchor>
        {recruiterPhone && <TrackedAnchor href={"tel:"+recruiterPhone} eventName="Recruiter Phone Clicked"><Phone size={16}/> {recruiterPhone}</TrackedAnchor>}
        <TrackedAnchor href={linkedin} target="_blank" rel="noreferrer" eventName="Recruiter LinkedIn Clicked"><Linkedin size={16}/> LinkedIn profile</TrackedAnchor>
        <TrackedAnchor href={github} target="_blank" rel="noreferrer" eventName="Recruiter GitHub Clicked"><Github size={16}/> GitHub profile</TrackedAnchor>
        <TrackedAnchor href="/#contact" eventName="Recruiter Contact Form Opened">Portfolio contact form <ArrowUpRight size={15}/></TrackedAnchor>
      </div>
    </section>
    <footer className="nexora-recruitment-footer"><span>NEXORA by Emanuel Kirui</span><span>Kenya · International graduate recruitment</span><Link href="/">Back to portfolio</Link></footer>
  </main>;
}
