# NEXORA Phase 9 — Opportunity data model proposal

**Status:** Design only — not applied  
**Target:** Existing portfolio Supabase project (project reference must be confirmed)  
**Application:** Existing Next.js App Router, Supabase Auth and protected `requireAdmin()` workspace

This proposal supports the graduate recruitment and client-acquisition workflows without creating a separate application. It is intentionally documentation only. No tables, policies, migrations or records have been created.

## 1. Current verified boundary

The connected Supabase account did not expose a database identifiable as the portfolio database. The Peachcar database is a separate product and must not be reused. Until the correct portfolio project is connected and approved, the existing downloadable CSV trackers remain local files and are not described as synchronised records.

## 2. Proposed tables

### `recruitment_applications`

One record per vacancy/application.

| Field | Proposed type | Purpose |
|---|---|---|
| `id` | uuid, primary key | Application identifier |
| `owner_id` | uuid, references auth.users | Restrict records to the portfolio owner |
| `company_name` | text, required | Employer |
| `role_title` | text, required | Vacancy title |
| `job_url` | text | Original vacancy link |
| `country` / `location` | text | Target geography |
| `work_mode` | text | Remote, hybrid or onsite |
| `source` | text | Company site, recruiter, referral, job board |
| `status` | text with check constraint | Saved, Preparing, Applied, Assessment, Interview, Offer, Rejected, Withdrawn |
| `date_found` | date | Date opportunity was found |
| `applied_at` | timestamptz | Submission time |
| `deadline_at` | timestamptz | Vacancy deadline if known |
| `next_follow_up_at` | timestamptz | Next action date |
| `notes` | text | Private application notes |
| `created_at` / `updated_at` | timestamptz | Record timestamps |

Recommended indexes: `(owner_id, status)`, `(owner_id, next_follow_up_at)`, and `(owner_id, applied_at)`.

### `recruitment_application_activity`

An append-oriented history of status changes, assessments, interviews, follow-ups and outcomes. Each row references one application and its owner. This enables conversion calculations without overwriting the history.

Suggested fields: `id`, `application_id`, `owner_id`, `event_type`, `summary`, `occurred_at`, `created_at`.

### `client_prospects`

One record per prospective client.

Suggested fields: `id`, `owner_id`, `organization_name`, `contact_name`, `contact_email`, `service_interest`, `stage`, `estimated_value_kes`, `next_follow_up_at`, `notes`, `created_at`, `updated_at`.

Suggested stages: New, Contacted, Discovery, Proposal, Negotiation, Won, Lost, Paused.

### `client_prospect_activity`

History for discovery calls, proposals, follow-ups and decisions. Suggested fields: `id`, `prospect_id`, `owner_id`, `event_type`, `summary`, `occurred_at`, `created_at`.

## 3. Row-level security requirements

All proposed tables must have RLS enabled before exposure through the Supabase Data API.

- Grant access only to the authenticated portfolio administrator.
- Require `owner_id = auth.uid()` in every applicable `USING` and `WITH CHECK` expression.
- Require the trusted `app_metadata.role = portfolio_admin` claim; never use user-editable `user_metadata` for authorization.
- Preserve the application's existing `requireAdmin()` check, including its administrator email allowlist.
- Do not create public or anonymous read/write policies.
- Keep application notes, recruiter contact details and client prospect data private.
- Validate all status values and timestamps on the server.

## 4. Measurement design

Public engagement is already covered by the existing Vercel Analytics page-view integration and the Phase 9 custom events:

- Recruiter CV opened and print/PDF requested
- Recruitment/client resource downloaded
- Project case study, source repository and live demo clicked
- Recruiter email, LinkedIn, GitHub and contact form clicked

Do not store visitor IP addresses, browser fingerprints, recruiter identities or other personal analytics data in the application tables. Application and client conversion metrics should be calculated from the owner's own records and activity history.

## 5. Acceptance criteria before implementation

1. Confirm the correct portfolio Supabase project reference and environment mapping.
2. Review the final table definitions, retention and privacy requirements.
3. Explicitly approve schema changes and migrations.
4. Apply RLS and verify unauthorized access is denied.
5. Implement server-side CRUD actions behind `requireAdmin()`.
6. Test create, update, status transitions, follow-up filtering and deletion/retention rules.
7. Verify that no application or prospect records are exposed publicly.

**No SQL migration has been generated or applied.**
