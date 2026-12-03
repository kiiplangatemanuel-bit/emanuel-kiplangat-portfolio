-- Professional profile refresh and three evidence-labelled project case studies.
-- This migration is intentionally committed to the review branch only.
-- It is NOT applied to Supabase by this change.

update public.portfolio_profile
set
  full_name = 'Emanuel Kiplangat Kirui',
  headline = 'Independent Software Developer · Java · Spring Boot · Backend Systems · AI Integration · Cloud',
  bio = 'I’m Emanuel Kiplangat Kirui, founder of Kiplangat Software Solutions and a fourth-year Bachelor of Science in Information Technology student at Karatina University, expected to graduate in 2027. I build practical software solutions, including professional websites, Java and Spring Boot applications, backend APIs and database-driven systems. I’m especially interested in AI integration and cloud technologies, and I aim to deliver reliable, maintainable software that solves real-world problems.',
  location = 'Kenya',
  github_url = 'https://github.com/kiiplangatemanuel-bit',
  availability_status = 'Available for freelance projects and collaborations',
  resume_url = '',
  updated_at = now()
where id = 1;

-- Remove the obsolete OneCore link to a generic/legacy landing page and private
-- repository URL from the public case-study buttons. The source repository is
-- private; a visitor-facing source link would not be useful.
update public.portfolio_projects
set
  summary = 'An enterprise-oriented, multi-tenant business platform bringing organisation-aware operations into one connected workspace.',
  description = 'OneCore Digital Hub is an ongoing enterprise software product focused on connecting business operations through a shared application foundation. Its documented architecture uses one frontend, one shared API and one authoritative PostgreSQL database, with organisation and branch context shaping access to business workflows. The repository contains a broad set of operational domains, but the project documentation explicitly distinguishes executable foundations and implemented workflows from modules that still require implementation, provider credentials, acceptance testing or production sign-off.',
  technologies = array['TypeScript','React','TanStack Start','Vite','Python','FastAPI','PostgreSQL'],
  live_url = '',
  repo_url = '',
  problem = 'Organisations often rely on disconnected tools for identity, finance, inventory, procurement, sales and other operations. Fragmented data and permissions make cross-team workflows harder to control and audit. OneCore explores a unified, tenant-aware workspace that can connect those workflows without creating separate identities and portals for each module.',
  role_and_contributions = 'I lead the product direction and contribute to the software implementation across the frontend and backend. The repository documents work on the shared application experience, API integration, organisation and branch-aware access, platform administration, operational modules and automated tests. The case study deliberately does not claim that every catalogue domain or external provider integration is production-complete.',
  challenges_and_solutions = 'The central engineering challenge is maintaining clear organisation and branch boundaries while many business domains share one application. The documented approach keeps a single frontend and API, applies authorization in the backend rather than relying on hidden navigation, and uses explicit workflow states and audit records for sensitive operations. External integrations are treated as unverified until credentials, provider responses and acceptance checks exist.',
  outcomes = 'The repository contains an executable application foundation, API implementation, domain-specific workflows and automated tests covering areas such as authorization, workspace access, database security and platform administration. Project documentation explicitly states that this is not proof that every enterprise domain is production-ready. No customer adoption, revenue or performance metrics are claimed here.',
  gallery_urls = array[]::text[],
  updated_at = now()
where slug = 'onecore-digital-hub';

insert into public.portfolio_projects (
  title, slug, summary, description, technologies, live_url, repo_url, image_url,
  featured, published, sort_order, problem, role_and_contributions,
  challenges_and_solutions, outcomes, gallery_urls
) values (
  'Peachcar',
  'peachcar',
  'A Kenya-first vehicle marketplace with public listings, dealership administration and customer enquiry workflows.',
  'Peachcar is a vehicle marketplace built with a Next.js frontend and a Java/Spring Boot backend. Its documented product scope includes a public vehicle catalogue and detail pages, dealership-managed vehicle records, image uploads through Cloudinary, customer accounts and wishlists, and finance enquiry review. The public site is deployed, but the live catalogue API returned an empty list during this review, so the current public experience does not yet demonstrate populated vehicle inventory.',
  array['Next.js','React','TypeScript','Java 21','Spring Boot 3.5','PostgreSQL','Flyway','Cloudinary'],
  'https://peachcar.vercel.app',
  'https://github.com/kiiplangatemanuel-bit/peachcar',
  '',
  true,
  true,
  2,
  'Car buyers need a clear way to browse vehicle information, compare listings and contact a dealership. Dealership staff also need a controlled way to manage inventory, publish vehicles and handle customer finance enquiries without hard-coding contact details into each listing.',
  'I developed the Next.js public experience and Java/Spring Boot backend, connecting vehicle catalogue and detail views to PostgreSQL. The repository README documents administration for vehicle records and publication status, Cloudinary image uploads, centrally managed dealership contact settings, customer registration and wishlists, and a finance enquiry review workflow.',
  'The system spans a Java API, a Next.js frontend, PostgreSQL persistence and external image storage. The documented implementation uses session-based authentication, CSRF protection for state-changing admin requests, BCrypt password hashes, role separation between administrators and customers, and image type/signature checks. A key current limitation is that the deployed public vehicles endpoint returned an empty array during review; the live site therefore needs populated published inventory before it can be presented as a complete marketplace.',
  'The public website responded successfully during review and the public catalogue endpoint responded with HTTP 200, but returned an empty array. The repository README documents the implemented workflows and a CI workflow for frontend production build and backend Maven verification. The latest CI result and real vehicle-image gallery were not independently verified in this review; no sales, customer or performance metrics are claimed.',
  array[]::text[]
)
on conflict (slug) do update set
  title = excluded.title,
  summary = excluded.summary,
  description = excluded.description,
  technologies = excluded.technologies,
  live_url = excluded.live_url,
  repo_url = excluded.repo_url,
  image_url = excluded.image_url,
  featured = excluded.featured,
  published = excluded.published,
  sort_order = excluded.sort_order,
  problem = excluded.problem,
  role_and_contributions = excluded.role_and_contributions,
  challenges_and_solutions = excluded.challenges_and_solutions,
  outcomes = excluded.outcomes,
  gallery_urls = excluded.gallery_urls,
  updated_at = now();

insert into public.portfolio_projects (
  title, slug, summary, description, technologies, live_url, repo_url, image_url,
  featured, published, sort_order, problem, role_and_contributions,
  challenges_and_solutions, outcomes, gallery_urls
) values (
  'CivicTrack Kenya',
  'civictrack-kenya',
  'A proposed citizen-facing platform for reporting and tracking public-service issues in Nairobi City County.',
  'CivicTrack Kenya is an academic final-year project concept focused on improving citizen feedback, public-service accountability and visibility into reported issues across Nairobi City County departments. The agreed scope is citizen-facing: residents submit and follow reports, while county officers do not receive accounts or access through this project scope. This is a proposal-stage concept, not a deployed system.',
  array['Java','Spring Boot','PostgreSQL','REST API Design'],
  '',
  '',
  '',
  false,
  true,
  3,
  'Residents can find it difficult to submit public-service complaints, understand whether an issue has been received, or follow progress across departments. A structured citizen reporting channel could improve traceability and make public feedback easier to organise.',
  'I am developing this as an individual Bachelor of Science in Information Technology final-year project. The current project direction defines the target context as Nairobi City County, covers multiple county departments and limits system access to citizens. The planned academic deliverables include the proposal, requirements, research instruments and implementation plan.',
  'The key design constraint is keeping the system citizen-facing while supporting clear report categorisation, status visibility and accountability across multiple departments. The proposal must define privacy, moderation, duplicate reporting, status transitions and safe handling of potentially sensitive submissions before implementation begins.',
  'The current verified outcome is a defined academic project direction and scope. No working application, repository, deployment, screenshots, automated tests or county integration were found during this review. Implementation outcomes will be added only after the system is built and tested.',
  array[]::text[]
)
on conflict (slug) do update set
  title = excluded.title,
  summary = excluded.summary,
  description = excluded.description,
  technologies = excluded.technologies,
  live_url = excluded.live_url,
  repo_url = excluded.repo_url,
  image_url = excluded.image_url,
  featured = excluded.featured,
  published = excluded.published,
  sort_order = excluded.sort_order,
  problem = excluded.problem,
  role_and_contributions = excluded.role_and_contributions,
  challenges_and_solutions = excluded.challenges_and_solutions,
  outcomes = excluded.outcomes,
  gallery_urls = excluded.gallery_urls,
  updated_at = now();
