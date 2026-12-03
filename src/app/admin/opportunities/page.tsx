import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Building2, Inbox, Layers3, UserRoundSearch } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import "../../opportunities/opportunities.css";

export const dynamic = "force-dynamic";

export default async function AdminOpportunitiesPage() {
  const { user } = await requireAdmin();
  return <main className="admin-shell"><div className="container">
    <header className="admin-header">
      <div><div className="eyebrow">NEXORA / PRIVATE WORKSPACE</div><h1>Opportunity desk.</h1><p className="muted">Signed in as {user.email}. Your recruitment and client-acquisition workspace.</p></div>
      <div className="admin-header-actions"><Link className="btn secondary" href="/admin">← Main dashboard</Link><Link className="btn secondary" href="/opportunities" target="_blank">Open public kits ↗</Link></div>
    </header>
    <section className="admin-panel">
      <div className="section-kicker">01 / GRADUATE RECRUITMENT</div><h2>Recruiter-facing profile</h2>
      <p className="muted">Review the public graduate full-stack profile, project evidence, education details and contact routes before sending applications. Keep all claims aligned with what you can demonstrate.</p>
      <div className="nexora-admin-opportunity-actions">
        <Link href="/recruitment"><UserRoundSearch size={17}/> Preview recruiter profile <ArrowUpRight size={14}/></Link>
        <a href="/resources/nexora/recruitment-profile.md" download><BriefcaseBusiness size={17}/> Recruitment profile document <ArrowUpRight size={14}/></a>
        <a href="/resources/nexora/job-application-tracker.csv" download><Layers3 size={17}/> Job application tracker <ArrowUpRight size={14}/></a>
        <Link href="/cv">Review / print CV <ArrowUpRight size={14}/></Link>
      </div>
    </section>
    <section className="admin-panel">
      <div className="section-kicker">02 / CLIENT ACQUISITION</div><h2>Prospect-to-project workflow</h2>
      <p className="muted">Record prospects in the tracker, qualify them through discovery, issue a written proposal and quotation, then track the agreed next action. The CSV tracker is a downloadable working file; it is not synchronised to Supabase.</p>
      <div className="nexora-admin-opportunity-actions">
        <a href="/resources/nexora/client-services-profile.md" download><Building2 size={17}/> Services profile <ArrowUpRight size={14}/></a>
        <a href="/resources/nexora/client-proposal-template.md" download>Proposal template <ArrowUpRight size={14}/></a>
        <a href="/resources/nexora/client-prospect-tracker.csv" download>Prospect tracker <ArrowUpRight size={14}/></a>
      </div>
    </section>
    <section className="admin-panel">
      <div className="section-kicker">03 / EXISTING CMS CONNECTIONS</div><h2>Keep the portfolio current</h2>
      <p className="muted">These links reuse the current protected CMS and enquiry records. Public portfolio page views and recruiter engagement clicks are measured through the existing Vercel Analytics integration. Application status, interview outcomes and private notes remain in the downloadable local tracker until the portfolio database is connected and a secure schema is approved.</p>
      <div className="nexora-admin-opportunity-actions">
        <Link href="/admin/content"><Layers3 size={17}/> Manage published services and experience <ArrowUpRight size={14}/></Link>
        <Link href="/admin/content"><Inbox size={17}/> Review existing enquiry inbox <ArrowUpRight size={14}/></Link>
        <Link href="/admin">Manage profile, CV and projects <ArrowUpRight size={14}/></Link>
      </div>
    </section>
    <p className="muted">Privacy note: keep local tracker files private. Do not store passwords, identity documents, sensitive customer information or confidential client data in them.</p>
  </div></main>;
}
