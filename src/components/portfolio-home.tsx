import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Cloud, Code2, Database, Github, Linkedin, Mail, MapPin, MessageCircle, Sparkles } from "lucide-react";
import type { Education, Profile, Project, Skill } from "@/lib/types";
import GithubShowcase from "@/components/github-showcase";
import TrackedAnchor from "@/components/tracked-anchor";
import { fallbackProjects } from "@/lib/data";

type Props = { profile: Profile; projects: Project[]; skills: Skill[]; education: Education[] };

function whatsappNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) return "254" + digits.slice(1);
  if (digits.startsWith("254")) return digits;
  if (digits.startsWith("7") || digits.startsWith("1")) return "254" + digits;
  return digits;
}

const focusAreas = [
  { icon: Code2, title: "Web applications", copy: "Modern, responsive experiences designed around real user needs." },
  { icon: Braces, title: "Backend engineering", copy: "Java, Spring Boot, APIs and maintainable business logic." },
  { icon: Database, title: "Data & platforms", copy: "Reliable PostgreSQL data models, integrations and workflows." },
  { icon: Cloud, title: "AI & cloud", copy: "Useful AI capabilities and cloud-ready software foundations." }
];

export default function PortfolioHome({ profile, projects, skills, education }: Props) {
  const initials = profile.full_name.split(" ").map(part => part[0]).slice(0, 2).join("");
  const publicEmail = profile.email || "kiiplangatemanuel@gmail.com";
  const groups = skills.reduce<Record<string, Skill[]>>((result, skill) => {
    (result[skill.category || "Technology"] ??= []).push(skill);
    return result;
  }, {});
  const catalogProjects = [...projects, ...fallbackProjects.filter(defaultProject => !projects.some(project => project.slug === defaultProject.slug))];
  const featured = catalogProjects.filter(project => project.featured);
  const selectedProjects = [...featured, ...catalogProjects.filter(project => !project.featured)].slice(0, 3);

  return (
    <main className="premium-home">
      <header className="premium-header">
        <div className="premium-container premium-nav">
          <Link className="premium-brand nexora-brand" href="/" aria-label="NEXORA by Emanuel Kirui home"><span className="nexora-mark" aria-hidden="true">N</span><span className="nexora-word">NEXORA</span><small>by Emanuel Kirui</small></Link>
          <nav className="premium-nav-links" aria-label="Main navigation">
            <a href="#about">About</a><a href="#work">Projects</a><a href="#services">Services</a><a href="#expertise">Expertise</a><a href="#education">Education</a>
            <Link href="/blog">Journal</Link><Link href="/cv">CV</Link><Link href="/opportunities">Opportunity kits</Link>
          </nav>
          <div className="premium-nav-actions"><Link className="premium-nav-cv" href="/opportunities">Opportunity kits</Link><Link className="premium-nav-cv" href="/recruitment">For recruiters · Profile</Link><a className="premium-nav-cta" href="#contact">Discuss a project <ArrowUpRight size={15}/></a></div>
        </div>
      </header>

      <section className="premium-hero" id="home">
        <div className="premium-container premium-hero-grid">
          <div className="premium-hero-copy">
            <div className="premium-overline"><span className="premium-pulse"/> NEXORA <span className="overline-divider"/> FULL-STACK SOFTWARE ENGINEERING <span className="overline-divider"/> KENYA</div>
            <h1>Engineering ideas into <span>useful software.</span></h1>
            <p className="premium-lead">{profile.bio}</p>
            <div className="premium-actions">
              <a className="premium-button premium-button-primary" href="#work">Explore selected work <ArrowUpRight size={17}/></a>
              <a className="premium-button premium-button-ghost" href="#contact">Discuss a project <ArrowRight size={16}/></a>
              <TrackedAnchor className="premium-button premium-button-ghost" href="/recruitment" eventName="Homepage Recruiter Profile Opened">Graduate recruiters · View profile <ArrowUpRight size={16}/></TrackedAnchor>
            </div>
            <div className="premium-hero-meta">
              <span><MapPin size={14}/>{profile.location || "Kenya"}</span>
              <span><Sparkles size={14}/>{profile.availability_status || "Open to opportunities and collaboration"}</span>
            </div>
          </div>
          <div className="premium-hero-art" aria-label={profile.full_name + " profile"}>
            <div className="hero-art-grid"/>
            <div className="hero-art-orbit orbit-a"/><div className="hero-art-orbit orbit-b"/>
            <div className="hero-code-card">
              <div className="hero-code-top"><span/><span/><span/><small>developer.profile</small></div>
              <div className="hero-code-body">
                <div className="code-muted">01 <span>const</span> developer = {"{"}</div>
                <div className="code-line">02&nbsp;&nbsp; name: <b>&quot;{profile.full_name}&quot;</b>,</div>
                <div className="code-line">03&nbsp;&nbsp; focus: <b>&quot;Full-stack engineering&quot;</b>,</div>
                <div className="code-line">04&nbsp;&nbsp; build: <b>&quot;Useful things&quot;</b>,</div>
                <div className="code-muted">05 {"}"};</div>
                <div className="code-cursor">▍</div>
              </div>
              <div className="hero-code-bottom"><span className="premium-pulse"/> AVAILABLE FOR SELECT PROJECTS</div>
            </div>
            <div className="hero-avatar-wrap">
              {profile.avatar_url ? <Image src={profile.avatar_url} alt={profile.full_name} width={112} height={112} unoptimized/> : <span>{initials}</span>}
            </div>
            <div className="hero-floating-label label-one"><Code2 size={15}/> Build with purpose</div>
            <div className="hero-floating-label label-two"><Cloud size={15}/> React · Java · Cloud</div>
          </div>
        </div>
        <a className="premium-scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>

      <section className="premium-section premium-about" id="about">
        <div className="premium-container">
          <div className="premium-section-heading"><span className="premium-section-index">01 / ABOUT</span><span className="premium-section-rule"/></div>
          <div className="premium-about-grid">
            <h2>Engineering with curiosity.<br/><span>Building with intention.</span></h2>
            <div className="premium-about-copy"><p>I’m <strong>{profile.full_name}</strong>, the developer behind NEXORA. I enjoy turning practical challenges into clear, dependable digital experiences.</p><p>My work and learning focus on backend engineering, full-stack applications, data systems and thoughtful AI integration. I value clean architecture, useful outcomes and continuous improvement.</p>
              <div className="premium-socials">
                {profile.github_url && <TrackedAnchor href={profile.github_url} target="_blank" rel="noreferrer" eventName="Homepage GitHub Profile Clicked"><Github size={16}/> GitHub <ArrowUpRight size={13}/></TrackedAnchor>}
                {profile.linkedin_url && <TrackedAnchor href={profile.linkedin_url} target="_blank" rel="noreferrer" eventName="Homepage LinkedIn Profile Clicked"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></TrackedAnchor>}
                {publicEmail && <TrackedAnchor href={"mailto:" + publicEmail} eventName="Homepage Email Contact Clicked"><Mail size={16}/> Email <ArrowUpRight size={13}/></TrackedAnchor>}
              </div>
            </div>
          </div>
          <div className="premium-focus-grid">
            {focusAreas.map((item, index) => { const Icon = item.icon; return <article className="premium-focus-card" key={item.title}><div className="focus-card-top"><Icon size={20}/><span>0{index + 1}</span></div><h3>{item.title}</h3><p>{item.copy}</p></article>; })}
          </div>
        </div>
      </section>

      <section className="premium-section premium-work" id="work">
        <div className="premium-container">
          <div className="premium-section-heading"><span className="premium-section-index">02 / SELECTED WORK</span><span className="premium-section-rule"/><Link href="/portfolio">View complete portfolio <ArrowUpRight size={15}/></Link></div>
          <div className="premium-work-intro"><h2>Selected projects<span>.</span></h2><p>A closer look at products, experiments and engineering work in progress. Each project is presented with its real status and available evidence.</p></div>
          <div className="premium-project-grid">
            {selectedProjects.map((project, index) => <article className="premium-project-card" key={project.id}>
              <div className={"premium-project-visual project-visual-" + (index % 3)}>
                {project.image_url ? <Image src={project.image_url} alt={project.title + " project screenshot"} fill sizes="(max-width: 760px) 100vw, 50vw" unoptimized className="premium-project-image"/> : <div className="project-placeholder-ui"><div className="placeholder-ui-top"><i/><i/><i/><span>{project.slug}</span></div><div className="placeholder-ui-content"><div className="placeholder-ui-sidebar"/><div className="placeholder-ui-main"><b>{project.title}</b><span/><span/><div className="placeholder-ui-blocks"><i/><i/><i/></div></div></div></div>}
                <span className="premium-project-number">0{index + 1}</span>
              </div>
              <div className="premium-project-info"><div className="premium-project-kicker">{project.slug === "civictrack-kenya" ? "ACADEMIC PROJECT · PROPOSAL" : project.slug === "onecore-digital-hub" ? "PRODUCT · IN DEVELOPMENT" : project.slug === "peachcar" ? "LIVE PROJECT · INVENTORY PENDING" : project.featured ? "FEATURED PROJECT" : "SELECTED PROJECT"}</div><h3>{project.title}</h3><p>{project.summary}</p><div className="premium-tags">{project.technologies?.slice(0, 5).map(tag => <span key={tag}>{tag}</span>)}</div><div className="premium-project-links"><TrackedAnchor href={"/projects/" + project.slug} eventName="Homepage Project Case Study Opened" eventProperties={{project:project.slug}}>Read case study <ArrowUpRight size={15}/></TrackedAnchor>{project.live_url && <TrackedAnchor href={project.live_url} target="_blank" rel="noreferrer" eventName="Homepage Live Project Opened" eventProperties={{project:project.slug}}>Live project <ArrowUpRight size={15}/></TrackedAnchor>}</div></div>
            </article>)}
            {selectedProjects.length === 0 && <div className="premium-empty-work"><h3>Project stories are taking shape.</h3><p>New work will appear here as it is documented and published.</p></div>}
          </div>
        </div>
      </section>

      <div className="premium-github-wrap"><GithubShowcase/></div>

      <section className="premium-section premium-services" id="services">
        <div className="premium-container">
          <div className="premium-section-heading"><span className="premium-section-index">03 / SERVICES</span><span className="premium-section-rule"/></div>
          <div className="premium-work-intro"><h2>Practical skills.<br/><span>Useful outcomes.</span></h2><p>Focused development support for individuals, startups and organisations. Scope, deliverables and timelines are agreed before work begins.</p></div>
          <div className="premium-services-grid">
            <article className="premium-service-card"><div className="premium-service-index">01</div><Code2 size={22}/><h3>Websites & web applications</h3><p>Responsive business websites, portfolio sites and application interfaces built around clear user journeys.</p><span>Next.js · React · TypeScript</span></article>
            <article className="premium-service-card"><div className="premium-service-index">02</div><Braces size={22}/><h3>Backend APIs & business systems</h3><p>Backend services, REST APIs, database-backed workflows and administration tools for practical business needs.</p><span>Java · Spring Boot · PostgreSQL</span></article>
            <article className="premium-service-card"><div className="premium-service-index">03</div><Database size={22}/><h3>Database & integrations</h3><p>Data modelling, application integration and support connecting the parts of a software workflow.</p><span>PostgreSQL · Supabase · APIs</span></article>
            <article className="premium-service-card"><div className="premium-service-index">04</div><Cloud size={22}/><h3>Technical collaboration</h3><p>Project-based development support, debugging and implementation collaboration with clear scope and communication.</p><span>Git · Testing · Cloud foundations</span></article>
          </div>
          <div className="premium-services-note"><Sparkles size={16}/><p>Have a defined requirement? Share the problem, expected outcome and preferred timeline. I’ll review the scope and confirm whether it’s a good fit.</p><Link href="/portfolio#contact">Discuss a project <ArrowUpRight size={15}/></Link></div>
          <div className="premium-opportunity-strip">
            <article><div className="premium-opportunity-label">FOR RECRUITERS & HIRING TEAMS</div><h3>Assess my experience and engineering work.</h3><p>Review my education, technical toolkit and documented project contributions in one place.</p><Link href="/cv">Open professional CV <ArrowUpRight size={15}/></Link></article>
            <article><div className="premium-opportunity-label">FOR CLIENTS & COLLABORATORS</div><h3>Start with the problem you need to solve.</h3><p>Share your goals, required functionality and target timeline through the existing enquiry form.</p><Link href="/portfolio#contact">Send a project enquiry <ArrowUpRight size={15}/></Link></article>
          </div>
        </div>
      </section>

      <section className="premium-section premium-expertise" id="expertise">
        <div className="premium-container">
          <div className="premium-section-heading"><span className="premium-section-index">03 / TOOLKIT</span><span className="premium-section-rule"/></div>
          <div className="premium-work-intro"><h2>Tools for thoughtful<br/><span>problem solving.</span></h2><p>A growing toolkit shaped by practical projects, coursework and continuous experimentation. Proficiency labels reflect an honest self-assessment.</p></div>
          {Object.keys(groups).length > 0 ? <div className="premium-skills-grid">{Object.entries(groups).map(([group, items]) => <article className="premium-skill-group" key={group}><h3>{group}</h3><div className="premium-skill-list">{items.map(skill => <div className="premium-skill-item" key={skill.id}><span>{skill.name}</span>{skill.proficiency && <small>{skill.proficiency}</small>}</div>)}</div></article>)}</div> : <p className="premium-empty-note">The skills list is being updated.</p>}
        </div>
      </section>

      <section className="premium-section premium-education" id="education">
        <div className="premium-container">
          <div className="premium-section-heading"><span className="premium-section-index">04 / EDUCATION</span><span className="premium-section-rule"/></div>
          <div className="premium-education-grid"><h2>Learning is part<br/>of the <span>work.</span></h2><div className="premium-education-list">{education.map(item => <article key={item.id}><span>{item.start_year || "—"} — {item.end_year || "Present"}</span><div><h3>{item.qualification}</h3><p>{item.institution}</p>{item.details && <small>{item.details}</small>}</div><ArrowUpRight size={17}/></article>)}</div></div>
        </div>
      </section>

      <section className="premium-contact" id="contact">
        <div className="premium-container premium-contact-inner"><div className="premium-section-index">06 / LET’S CONNECT</div><h2>Let’s find the<br/><span>right next step.</span></h2><p>For internship and employment opportunities, freelance projects or technical collaboration, choose the route that best describes your enquiry. Messages are handled through the existing portfolio contact system.</p>
          <div className="premium-actions">
            {publicEmail && <TrackedAnchor className="premium-button premium-button-primary" href={"mailto:" + publicEmail} eventName="Homepage Email Contact Clicked"><Mail size={16}/> Send an email <ArrowUpRight size={15}/></TrackedAnchor>}
            {profile.phone && <a className="premium-button premium-button-ghost" href={"https://wa.me/" + whatsappNumber(profile.phone) + "?text=" + encodeURIComponent("Hello Emanuel, I found your portfolio and would like to connect.")} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp <ArrowUpRight size={15}/></a>}
            <Link className="premium-button premium-button-ghost" href="/portfolio#contact">Send a project enquiry <ArrowUpRight size={15}/></Link>
            <Link className="premium-button premium-button-ghost" href="/portfolio#contact">Internship / employment enquiry <ArrowUpRight size={15}/></Link>
            <Link className="premium-button premium-button-ghost" href="/cv">View my CV <ArrowUpRight size={15}/></Link>
          </div>
        </div>
      </section>

      <footer className="premium-footer"><div className="premium-container premium-footer-inner"><Link className="premium-brand nexora-brand" href="/" aria-label="NEXORA by Emanuel Kirui home"><span className="nexora-mark" aria-hidden="true">N</span><span className="nexora-word">NEXORA</span><small>by Emanuel Kirui</small></Link><span>© {new Date().getFullYear()} NEXORA by Emanuel Kirui · Technology built with purpose.</span><a href="#home">Back to top ↑</a></div></footer>
    </main>
  );
}
