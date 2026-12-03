import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, ArrowUpRight, BriefcaseBusiness, Building2, FileText, MessageSquareText, Target, UserRoundSearch } from "lucide-react";
import "./opportunities.css";
import TrackedAnchor from "@/components/tracked-anchor";

export const metadata: Metadata = {
  title: "Opportunity Kits",
  description: "Graduate recruitment and client-acquisition resources from NEXORA by Emanuel Kirui."
};

const recruitment = [
  { title: "Recruitment profile", detail: "A truthful, role-ready professional profile with project evidence and contact links.", href: "/resources/nexora/recruitment-profile.md", format: "Markdown" },
  { title: "Cover letter template", detail: "A reusable application letter for graduate, junior and entry-level roles.", href: "/resources/nexora/cover-letter-template.md", format: "Markdown" },
  { title: "Recruiter outreach & interview guide", detail: "LinkedIn messages, follow-ups, a short introduction and a practical interview checklist.", href: "/resources/nexora/recruiter-outreach.md", format: "Markdown" },
  { title: "Job application tracker", detail: "Track employers, role links, application status, interviews and next actions.", href: "/resources/nexora/job-application-tracker.csv", format: "CSV spreadsheet" }
];

const client = [
  { title: "NEXORA services profile", detail: "A concise overview of services, delivery approach, evidence and commercial boundaries.", href: "/resources/nexora/client-services-profile.md", format: "Markdown" },
  { title: "Project proposal template", detail: "Define the client's problem, deliverables, scope, milestones, acceptance and handover.", href: "/resources/nexora/client-proposal-template.md", format: "Markdown" },
  { title: "Quotation template", detail: "Prepare an itemised KES quotation with milestones, third-party costs and assumptions.", href: "/resources/nexora/quotation-template.md", format: "Markdown" },
  { title: "Client discovery questionnaire", detail: "Gather requirements before estimating price, scope or delivery time.", href: "/resources/nexora/client-discovery-questionnaire.md", format: "Markdown" },
  { title: "Client outreach messages", detail: "Warm introduction, WhatsApp outreach, follow-up and referral request templates.", href: "/resources/nexora/client-outreach-messages.md", format: "Markdown" },
  { title: "Client prospect tracker", detail: "Track prospects, discovery, proposals, follow-ups and outcomes.", href: "/resources/nexora/client-prospect-tracker.csv", format: "CSV spreadsheet" }
];

function ResourceList({ items }: { items: typeof recruitment }) {
  return <div className="nexora-kit-resources">{items.map(item => <article className="nexora-kit-resource" key={item.href}>
    <div className="nexora-kit-file-icon"><FileText size={17}/></div>
    <div className="nexora-kit-resource-copy"><h3>{item.title}</h3><p>{item.detail}</p><small>{item.format}</small></div>
    <TrackedAnchor href={item.href} download aria-label={`Download ${item.title}`} eventName="Opportunity Resource Downloaded" eventProperties={{resource:item.title}}><ArrowDownToLine size={16}/><span>Download</span></TrackedAnchor>
  </article>)}</div>;
}

export default function OpportunitiesPage() {
  return <main className="nexora-opportunities-page">
    <nav className="nexora-opportunities-nav"><Link href="/"><ArrowLeft size={15}/> Back to NEXORA</Link><span><b>NEXORA</b><small>by Emanuel Kirui</small></span><Link href="/recruitment">Recruiter profile <ArrowUpRight size={14}/></Link></nav>
    <header className="nexora-opportunities-hero">
      <div className="nexora-opportunities-kicker">NEXORA / OPPORTUNITY DESK</div>
      <h1>Turn engineering work into <em>real opportunities.</em></h1>
      <p>Graduate recruitment resources for international and Kenyan opportunities, alongside practical tools for carefully scoped client projects.</p>
      <div className="nexora-opportunities-actions"><Link className="nexora-kit-primary" href="/recruitment"><UserRoundSearch size={16}/> Open recruiter profile</Link><a className="nexora-kit-secondary" href="#recruitment"><BriefcaseBusiness size={16}/> Explore recruitment kit</a><a className="nexora-kit-secondary" href="#clients"><Building2 size={16}/> Explore client kit</a></div>
      <div className="nexora-opportunities-principle"><Target size={17}/><span>Evidence first. Clear scope. Honest project status. No invented credentials or guaranteed outcomes.</span></div>
    </header>
    <section className="nexora-kit-section" id="recruitment">
      <div className="nexora-kit-section-heading"><div><div className="nexora-opportunities-kicker">01 / CAREER CHANNEL</div><h2>Graduate recruitment kit</h2><p>For international graduate programmes, junior full-stack roles and suitable entry-level opportunities.</p></div><BriefcaseBusiness size={25}/></div>
      <ResourceList items={recruitment}/>
      <div className="nexora-kit-note"><strong>Before applying</strong><p>Tailor your CV and letter to the actual vacancy. OneCore is in development, Peachcar is a live site with public inventory pending, and CivicTrack Kenya is an academic proposal. Keep those stages explicit.</p><Link href="/cv">Open the online CV <ArrowUpRight size={14}/></Link></div>
    </section>
    <section className="nexora-kit-section" id="clients">
      <div className="nexora-kit-section-heading"><div><div className="nexora-opportunities-kicker">02 / BUSINESS CHANNEL</div><h2>Client acquisition kit</h2><p>For website, web application, backend API and business-system enquiries.</p></div><Building2 size={25}/></div>
      <ResourceList items={client}/>
      <div className="nexora-kit-note"><strong>Before quoting</strong><p>Run discovery first. Confirm deliverables, exclusions, integrations, data responsibilities, acceptance criteria, recurring costs and support. Agree price and milestones in writing before work begins.</p><Link href="/#contact">Start a project enquiry <ArrowUpRight size={14}/></Link></div>
    </section>
    <section className="nexora-kit-next-step"><MessageSquareText size={20}/><div><h2>Have a role or project in mind?</h2><p>Use the existing NEXORA contact route. Choose the relevant enquiry category and include enough detail for a useful response.</p></div><Link href="/#contact">Contact NEXORA <ArrowUpRight size={15}/></Link></section>
    <footer className="nexora-opportunities-footer"><span>NEXORA by Emanuel Kirui</span><span>Kenya · International graduate opportunities</span><Link href="/">Return to portfolio</Link></footer>
  </main>;
}
