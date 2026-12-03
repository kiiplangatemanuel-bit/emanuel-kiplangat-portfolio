import { createClient } from "@/lib/supabase/server";
import { defaultProfile, type Education, type Profile, type Project, type Skill } from "@/lib/types";

export const fallbackProjects: Project[] = [
  {
    id: "onecore-digital-hub",
    title: "OneCore Digital Hub",
    slug: "onecore-digital-hub",
    summary: "An enterprise-oriented, multi-tenant business platform bringing organisation-aware operations into one connected workspace.",
    description: "An ongoing enterprise software product with a shared frontend, API and PostgreSQL foundation. The repository documents implemented foundations and workflows alongside domains that still require completion and acceptance testing.",
    technologies: ["TypeScript", "React", "TanStack Start", "Vite", "Python", "FastAPI", "PostgreSQL"],
    live_url: "https://onecorebos.vercel.app/",
    repo_url: "https://github.com/kiiplangatemanuel-bit/onecore-digital-hub",
    image_url: "",
    featured: true,
    published: true,
    sort_order: 1,
    problem: "Disconnected business tools fragment data, permissions and workflows across teams.",
    role_and_contributions: "I lead the product direction and contribute across frontend and backend implementation, shared application workflows, organisation-aware access and automated testing.",
    challenges_and_solutions: "The project uses one frontend and API with backend-enforced organisation and branch boundaries. Sensitive workflows use explicit states and auditability; external integrations remain unverified until provider credentials and acceptance checks exist.",
    outcomes: "The repository contains an executable application foundation and automated tests for selected authorization, workspace, database-security and platform-administration areas. The project is ongoing; not every catalogue domain is production-complete.",
    architecture_summary: "A shared frontend, API and PostgreSQL foundation with organisation-aware access and branch boundaries. The repository documents implemented foundations alongside product areas that remain under development.",
    evidence_notes: ["Public source repository is available for code and commit inspection.", "A live application URL is published; individual workflows should be assessed against the current repository and deployment.", "The wider product remains in active development; not every module is represented as production-complete."],
    gallery_urls: []
  },
  {
    id: "peachcar",
    title: "Peachcar",
    slug: "peachcar",
    summary: "A Kenya-first vehicle marketplace with public listings, dealership administration and customer enquiry workflows.",
    description: "A Next.js and Java/Spring Boot marketplace with PostgreSQL persistence, Cloudinary image delivery, admin inventory management, customer accounts and finance enquiry review. The deployed public catalogue currently returns no vehicle records.",
    technologies: ["Next.js", "React", "TypeScript", "Java 21", "Spring Boot 3.5", "PostgreSQL", "Flyway", "Cloudinary"],
    live_url: "https://peachcar.vercel.app",
    repo_url: "https://github.com/kiiplangatemanuel-bit/peachcar",
    image_url: "",
    featured: true,
    published: true,
    sort_order: 2,
    problem: "Buyers need reliable vehicle information and a direct way to contact a dealership, while staff need a secure way to manage inventory and enquiries.",
    role_and_contributions: "I developed the public Next.js experience and Java/Spring Boot backend. The repository documents vehicle administration, Cloudinary uploads, central contact settings, customer accounts and wishlists, and finance enquiry review.",
    challenges_and_solutions: "The implementation combines session-based authentication, CSRF protection for admin mutations, BCrypt password hashes, role separation and image validation. The live catalogue endpoint returned an empty array during review, so populated public inventory remains a release gap.",
    outcomes: "The deployed site responds successfully and the catalogue endpoint returned HTTP 200 with an empty array during the last recorded review. The README documents implemented workflows and CI build/verification steps; populated public inventory remains a release gap.",
    architecture_summary: "A Next.js and React public experience backed by a Java/Spring Boot API and PostgreSQL, with Cloudinary used for vehicle image delivery. The repository also documents dealership administration and customer enquiry workflows.",
    evidence_notes: ["Public source repository is available for code and commit inspection.", "The public website is deployed, but the vehicle catalogue returned no records during the last recorded review.", "Treat admin, customer-account and finance workflows as repository-documented features until independently acceptance-tested."],
    gallery_urls: []
  },
  {
    id: "civictrack-kenya",
    title: "CivicTrack Kenya",
    slug: "civictrack-kenya",
    summary: "A proposed citizen-facing platform for reporting and tracking public-service issues in Nairobi City County.",
    description: "An individual final-year academic project concept for citizen feedback and public-service accountability across multiple Nairobi City County departments. Citizens are the only intended system users; county officer accounts are outside the agreed scope. This is a proposal-stage concept, not a deployed application.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "REST API Design"],
    live_url: "",
    repo_url: "",
    image_url: "",
    featured: false,
    published: true,
    sort_order: 3,
    problem: "Residents may struggle to submit public-service complaints and follow whether issues have been received or addressed.",
    role_and_contributions: "I am developing the project individually as part of my BSc Information Technology final-year work, defining the Nairobi City County context, citizen-only scope, requirements and academic proposal deliverables.",
    challenges_and_solutions: "The design must handle report categorisation, duplicate submissions, privacy, moderation and traceable status transitions while keeping access citizen-facing.",
    outcomes: "The verified outcome so far is a defined project direction and scope. No working application, repository, deployment, screenshots or test results were verified.",
    architecture_summary: "The proposal direction identifies Java/Spring Boot REST services and PostgreSQL as the intended implementation stack. This is a planned architecture, not an implemented system.",
    evidence_notes: ["Academic proposal-stage project; no deployed application or public source repository is currently linked.", "Scope is citizen-facing and focused on multiple Nairobi City County service areas.", "County officer accounts and unverified implementation claims are intentionally excluded."],
    gallery_urls: []
  }
];

const fallbackEducation: Education[] = [{
  id: "karatina-university-bsc-it",
  institution: "Karatina University",
  qualification: "Bachelor of Science in Information Technology",
  start_year: "2023",
  end_year: "2027",
  details: "Fourth-year undergraduate studies; expected graduation in 2027.",
  sort_order: 1
}];

const fallback = () => ({
  profile: defaultProfile,
  projects: fallbackProjects,
  skills: [] as Skill[],
  education: fallbackEducation
});

export async function getPortfolioData() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return fallback();
  }
  try {
    const supabase = await createClient();
    const [profileResult, projectsResult, skillsResult, educationResult] = await Promise.all([
      supabase.from("portfolio_profile").select("*").eq("id", 1).maybeSingle(),
      supabase.from("portfolio_projects").select("*").eq("published", true).order("featured", { ascending: false }).order("sort_order"),
      supabase.from("portfolio_skills").select("*").order("sort_order"),
      supabase.from("portfolio_education").select("*").order("sort_order")
    ]);
    return {
      profile: (profileResult.data as Profile | null) ?? defaultProfile,
      projects: (projectsResult.data as Project[] | null) ?? fallbackProjects,
      skills: (skillsResult.data as Skill[] | null) ?? [],
      education: (educationResult.data as Education[] | null) ?? fallbackEducation
    };
  } catch {
    return fallback();
  }
}
