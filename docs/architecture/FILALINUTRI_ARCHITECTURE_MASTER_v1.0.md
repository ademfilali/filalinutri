# FILALINUTRI — Architecture Master Reference

**Document ID:** FN-ARCH-MASTER  
**Version:** 1.0  
**Status:** Architecture baseline for review — not an implementation authorization  
**Prepared:** 24 December 2026  
**Product:** FilaliNutri  
**Founder / product owner:** Adem Filali  
**Current public website:** https://filalinutri.vercel.app/  
**Current hosting assumption:** Vercel (provisional; confirm before production changes)

---

## 1. Purpose of this document

This document is the single architectural reference for the next stages of FilaliNutri's website and product development. It is intended to be shared with Google AI Studio, Claude, or another development assistant together with the actual source-code repository when implementation is requested.

It consolidates the current technical audit, the proposed target architecture, migration principles, constraints, and recommended decisions.

**This is a target architecture, not a mandate to build every component immediately.** FilaliNutri must evolve progressively. The immediate priority is to establish a reliable, maintainable, high-quality public website foundation. The B2B application, API, database, scientific engine, and advanced integrations should be introduced only when their requirements and product workflows are ready.

No assistant or developer may interpret this document alone as permission to deploy, commit, push, delete source material, change production settings, provision paid services, or modify scientific models.

## 2. Product vision and boundaries

FilaliNutri is an AgriTech initiative focused on livestock and agricultural management. Its intended scope includes livestock management, animal nutrition, crops and forage, and a scientific/technical foundation supporting practical farm and advisory workflows.

The platform is intended to serve professional users, including agricultural businesses, farms, and technical/advisory organizations. It should be designed for international use, including multilingual and multi-region requirements.

### 2.1 Product boundaries

Keep these product surfaces distinct:

1. **Institutional / marketing website** — public, indexable, multilingual, focused on credibility, product explanation, scientific foundations, and contact.
2. **B2B application** — authenticated product experience for organizations and their users; designed for offline-first workflows where required.
3. **Backend API and data services** — secure business logic, identity/authorization enforcement, synchronization, and persistence.
4. **Scientific computation layer** — deterministic, versioned calculations with traceable inputs, units, assumptions, and references.
5. **Technical documentation** — developer and product documentation, introduced when the platform's complexity justifies it.

Do not merge marketing-site concerns with authenticated application concerns. In particular, do not share authentication sessions, application IndexedDB data, or private farm data with the public marketing site.

### 2.2 Scientific integrity

Scientific content, equations, coefficients, reference systems, and biological assumptions are controlled product assets.

- Never invent coefficients, formulas, scientific references, thresholds, or biological values.
- Do not silently change scientific meaning while editing copy or code.
- Keep units explicit and consistent.
- Record the source, edition/version, applicable species/class, assumptions, and calculation-model version.
- Make calculated results reproducible from their recorded inputs and model version.
- Treat unsupported or incomplete inputs as such; do not present false precision.
- Any scientific-model change requires explicit review and validation by the product owner and relevant subject-matter experts.

## 3. Current baseline — verified or reported in the technical audit

The following describes the current project as reported by the audit. Re-check the actual repository before making implementation decisions; the AI Studio workspace previously did not contain a `.git` directory, so Git status and remote history could not be verified there.

### 3.1 Current website stack

- Vite 8
- React 19
- TypeScript 7
- Tailwind CSS 4
- Lucide React
- ESM project configuration
- Static client-rendered website (SPA)
- Hash-based routing currently used for language/page navigation
- Ten principal pages and five locales: English, French, Spanish, Arabic (RTL), and Simplified Chinese

### 3.2 Current website limitations identified

- No backend, database, or user authentication in the current website.
- No persistent application data beyond locale preference in local storage.
- Contact actions currently use mailto, WhatsApp, or copy-to-clipboard rather than a transactional backend.
- Hash-based routes limit conventional SEO and clean URL management.
- SSR/SSG is not currently implemented.
- Hreflang and canonical URL handling require improvement.
- Sitemap generation depends on a valid `VITE_SITE_URL`.
- Some strings may remain hardcoded in English.
- Accessibility work is required, including keyboard navigation, skip links, contrast, and media accessibility.
- TypeScript strictness, automated tests, linting, formatting, and CI quality gates require strengthening.
- The Vite configuration was reported to use `__dirname` in an ESM context; verify and correct safely.
- `package-lock.json` and `bun.lock` coexist; package-manager policy must be standardized deliberately.
- A GitHub Pages deployment workflow and `public/404.html` remain from an earlier hosting path; their role must be reviewed against Vercel.
- The Google Search Console verification token in `index.html` is important and must be preserved.

### 3.3 Media optimization already reported

Phase 1B media work was reported as completed:

- Original media masters were copied into `archive/media-masters/active/` and `archive/media-masters/unreferenced/`.
- 25 active original media files and 16 unreferenced original files were retained in the archive.
- 16 unreferenced media files were removed from the public asset directory, not permanently deleted.
- Active images were optimized with modern WebP assets and fallback formats where appropriate.
- The video was recompressed, stripped of audio and metadata, and optimized for web delivery.
- Reported public asset footprint decreased from approximately 52.04 MB to 8.95 MB.
- Reported archive footprint: approximately 52.04 MB.
- `/archive/` was added to `.gitignore` and `.vercelignore`.
- Build and media-reference checks were reported as passing.
- Because the AI Studio workspace lacked `.git`, actual `git check-ignore` verification still needs to be run in the real local clone.

**Preservation rule:** do not delete, overwrite, or move original media masters without explicit approval. Before any repository cleanup, verify the archive is backed up outside the working copy.

## 4. Target architecture

Adopt the following architecture progressively. The proposed technologies are defaults to validate, not a requirement to provision all services now.

### 4.1 Repository and workspace

**Target:** pnpm workspace with a progressive monorepo; Turborepo may be added when task orchestration and caching provide real value.

Proposed structure:

```text
filalinutri/
├── apps/
│   ├── site/              # Public institutional website (Astro SSG)
│   ├── app/               # Future B2B application (React + Vite + PWA)
│   ├── api/               # Future Fastify modular monolith
│   ├── science-worker/    # Optional Python worker, only if justified
│   └── docs/              # Optional Astro Starlight documentation
├── packages/
│   ├── tokens/            # Design tokens
│   ├── ui/                # Reusable accessible UI primitives
│   ├── i18n/              # Locale configuration and shared translation utilities
│   ├── domain/            # Shared domain types and validation contracts
│   ├── nutrition-core/    # Deterministic scientific calculation core
│   └── config/            # Shared TypeScript, lint, and formatting configuration
├── archive/               # Original media masters; excluded from Git and deployment
├── docs/
│   ├── architecture/
│   ├── decisions/
│   └── product/
├── pnpm-workspace.yaml
└── ...
```

Do not create empty applications and packages simply to match this diagram. Create each workspace when a real implementation phase requires it.

### 4.2 Public website

**Target:** Astro with static site generation (SSG) as the default.

Reasons:
- Stronger SEO and crawlable HTML for public pages.
- Clean locale-aware URLs.
- Better control of metadata, canonical URLs, sitemap, and hreflang.
- Static delivery and lower operational complexity.
- React islands can be retained for genuinely interactive components.

Keep the existing content and all five locales. Migration must be content-preserving and verifiable, not an opportunity to rewrite scientific or institutional claims without approval.

### 4.3 B2B application

**Target:** React + Vite + PWA, with offline-first behavior designed around actual farm workflows.

Potential capabilities, to be implemented only after workflows are specified:
- Local data entry when connectivity is unavailable.
- IndexedDB-backed local persistence.
- An explicit synchronization outbox.
- Idempotent synchronization requests.
- Conflict detection and resolution.
- Clear distinction between locally saved, pending synchronization, synchronized, and conflicting records.

Do not use silent last-write-wins for critical records such as ration plans, stock movements, or other business/scientific data. The user must be able to understand when data is local, provisional, or server-confirmed.

### 4.4 Backend API

**Target:** Fastify modular monolith with OpenAPI 3.1 contracts.

Start as a modular monolith, not microservices. Establish clear domain modules and API contracts. Introduce separate services only when measurable operational or scaling needs justify them.

API principles:
- Version API routes, for example `/api/v1`.
- Validate inputs at the boundary.
- Enforce authorization server-side on every protected operation.
- Verify organization/tenant claims on the server; never trust a tenant ID supplied only by the client.
- Use idempotency keys for retryable write operations where appropriate.
- Maintain auditable records for sensitive business operations.
- Publish and test OpenAPI contracts.

### 4.5 Database and tenancy

**Target:** PostgreSQL, with PostGIS only when spatial requirements justify it.

For a multi-organization B2B platform:
- Model organizations and memberships explicitly.
- Enforce tenant isolation in the backend and database.
- Use PostgreSQL Row-Level Security (RLS), with policies tested for cross-tenant leakage.
- Consider `FORCE ROW LEVEL SECURITY` where appropriate to the deployment and database roles.
- Include auditability, backups, restore tests, and export strategy from the beginning.

Do not provision a production database until the MVP workflows, data model, provider, data region, security responsibilities, and operating costs have been reviewed.

### 4.6 Scientific computation

**Target:** a deterministic TypeScript scientific core for calculations that can run in the application and, where appropriate, on the server.

Python workers are optional and should be introduced only for justified workloads such as specialized scientific libraries, batch processing, or model execution that is unsuitable for the TypeScript core.

Scientific calculation requirements:
- Explicit model ID and immutable model version.
- Explicit input schema and units.
- Explicit output schema and units.
- Source references and model assumptions.
- Golden test cases reviewed by subject-matter experts.
- Reproducible results and traceable model version.
- No hidden or automatic substitution of one scientific system for another.

The first implementation scope should be a bovine pilot, but the exact production pathway must be decided before implementing formulas: dairy and beef are distinct use cases and must not be conflated. Preserve the existing scientific direction and references supplied by the product owner; do not select an edition or coefficient set without confirmation.

### 4.7 Identity and access management

For the future B2B product, evaluate OIDC/OAuth2 with PKCE, MFA, role-based access control, and organization membership.

Do not implement custom password cryptography or invent an authentication protocol. Select an identity provider only after reviewing:
- Data region and legal terms.
- MFA and account recovery.
- Organization/tenant support.
- Audit and session controls.
- Export and migration options.
- Cost at expected scale.

### 4.8 Interoperability and external data

Potential future standards and sources to evaluate against specific use cases:
- ICAR
- AgGateway
- ISOBUS
- OGC geospatial standards
- Sentinel-2
- ERA5
- NASA POWER

These are evaluation targets, not commitments to integrate every source. Each integration requires a defined user workflow, licensing review, data-quality assessment, and validation plan.

## 5. Internationalization and design system

### 5.1 Supported locales

Preserve the current five languages:
- English (`en`)
- French (`fr`)
- Spanish (`es`)
- Arabic (`ar`, RTL)
- Simplified Chinese (`zh-Hans`)

Use locale-aware routes and translation namespaces. Avoid loading all locale bundles for every visitor where the architecture permits locale-specific loading.

Arabic must be treated as a first-class RTL interface:
- Use CSS logical properties rather than hardcoded left/right layout assumptions.
- Test navigation, forms, tables, icons, spacing, and responsive behavior in RTL.
- Do not merely reverse text alignment while leaving the layout direction incorrect.

### 5.2 Visual identity

Maintain a premium, serious, international AgriTech identity. Avoid generic, overly saturated green agricultural styling.

Current visual direction:
- Deep navy
- Ivory
- Slate
- Restrained bronze accents
- Cormorant Garamond
- Plus Jakarta Sans
- IBM Plex Mono

Improve accessibility through design tokens, not scattered one-off overrides. Bronze shades may be adjusted where needed to meet WCAG contrast requirements, while preserving the brand's character. Validate color combinations rather than assuming that a visual match is accessible.

### 5.3 AI-generated imagery and photography

New AI-generated imagery may be used to improve the website's art direction, provided it is used transparently and responsibly.

Appropriate uses:
- Conceptual hero imagery.
- Abstract scientific/technological visualizations.
- Illustrative agricultural scenes that are clearly not documentary evidence.
- Decorative background imagery and non-factual visual storytelling.

Use real, authorized photographs for:
- The founder and actual team members.
- Real partner organizations and farms.
- Actual deployments, equipment, facilities, and field activities.
- Evidence supporting factual claims, customer stories, or project results.

Do not use AI imagery to fabricate partner logos, real customer sites, field results, scientific charts, product screenshots, or documentary evidence. Review generated livestock anatomy, breed characteristics, equipment, crop morphology, and agricultural context for visible inaccuracies.

For every image:
- Keep a high-resolution master outside the public delivery path.
- Generate optimized responsive web formats (WebP/AVIF where supported, with appropriate fallback).
- Define dimensions/aspect ratio to avoid layout shift.
- Use meaningful alt text for informative images and empty alt text for purely decorative images.
- Record origin, usage rights, and whether it is AI-generated.
- Do not include embedded AI-generated text as a substitute for real HTML text.

## 6. Security, privacy, and operational quality

Security requirements for the future application and API:
- Server-side authorization on every protected resource.
- Tenant isolation and tested database policies.
- Secure session and token handling through a reviewed identity solution.
- MFA for appropriate roles.
- Audit events for sensitive actions.
- Encryption in transit and at rest through the chosen infrastructure.
- Secret management; never commit secrets.
- Appropriate security headers, including a carefully tested Content Security Policy and HSTS where applicable.
- Dependency review and vulnerability management.
- Backups and tested restoration.
- Data export and deletion procedures consistent with applicable obligations.

Privacy and legal obligations must be reviewed for the actual markets and data types before launch. Do not claim compliance or certification without evidence.

Operational observability should be introduced proportionately:
- Structured logs.
- Error monitoring.
- Performance monitoring.
- OpenTelemetry where useful.
- Alerts for failures that affect users or data integrity.

## 7. Quality engineering baseline

Establish these foundations before major feature expansion:

- TypeScript strict mode, introduced with a staged migration if necessary.
- ESLint.
- Prettier.
- Vitest for unit and domain tests.
- Playwright for end-to-end browser tests.
- Build and type-check in CI.
- Accessibility checks for key journeys.
- Dependency and lockfile consistency.
- A documented local development setup.
- Preview environments separated from production.

Do not enable strict mode or change tooling by making a large, opaque rewrite. Make small, reviewable changes and resolve errors incrementally.

### 7.1 Minimum website acceptance tests

At minimum, verify:
- All ten current public pages.
- All five locales.
- Arabic RTL layout.
- Navigation and direct URL loading.
- Legacy hash URLs or an explicit redirect/compatibility strategy.
- SEO title, description, canonical, hreflang, sitemap, and social metadata.
- Google Search Console verification token remains intact.
- All images, video, fonts, and other media load correctly.
- No console errors or unexpected 404s.
- Keyboard navigation and visible focus.
- Responsive behavior on mobile, tablet, and desktop.
- Performance and layout stability.
- Contact links work as labelled.

A build passing is not proof that the site is visually correct. Browser-based checks and human review remain mandatory.

## 8. SEO, domains, and hosting

### 8.1 URLs and migration

Move from hash-based page navigation toward clean, locale-aware paths, for example:

```text
/en/
/en/platform/
/fr/
/fr/platform/
/ar/
/zh-hans/
```

The final URL scheme must be mapped and documented before migration.

Preserve legacy hash URLs through a compatibility shim or redirect strategy where technically possible. Do not break already shared or indexed URLs without a migration plan.

### 8.2 Canonical domain

The currently reported public address is `https://filalinutri.vercel.app/`. Do not assume that `filalinutri.com` or another custom domain has been acquired or configured.

Until a custom domain is actually secured and verified:
- Keep canonical URLs consistent with the real production host.
- Do not publish canonical URLs to an unowned domain.
- Keep production indexability decisions separate from preview deployments.

Recommended default:
- Preview deployments: `noindex`.
- Existing public production site: do not abruptly apply `noindex` if it is already indexed or receiving traffic.
- Custom-domain migration: plan canonical updates and redirects only after DNS, SSL, and ownership are confirmed.

### 8.3 Hosting

Vercel remains the provisional hosting target for the public site. Validate its configuration before changing deployment workflows.

The existing GitHub Pages workflow should first be reviewed and, if Vercel is the sole production host, converted to CI-only or disabled after confirming it is no longer needed. Do not delete deployment history or remove `public/404.html` blindly while legacy routes remain in use.

## 9. Recommended phased roadmap

### Phase 0 — Repository and asset integrity

Goal: establish a trustworthy source-of-truth repository and preserve existing work.

Tasks:
1. Work from the actual local Git clone, not an isolated AI Studio workspace.
2. Confirm branch, remote, working tree, and backup.
3. Run `git check-ignore -v` for both archive folders.
4. Confirm archive files are not already tracked; if tracked, review before removing them from the index.
5. Confirm original media masters are backed up outside the working copy.
6. Record a baseline inventory of current pages, locales, assets, routes, and critical content.
7. Confirm the current production deployment and GitHub Pages workflow status.

No source rewrite in this phase.

### Phase 1 — Engineering foundations

Goal: make the current project reliable before migration.

Tasks, in small reviewed steps:
1. Decide and validate one package manager.
2. Generate and verify its lockfile with a clean install.
3. Remove unused dependencies only after confirming they are genuinely unused.
4. Correct ESM configuration issues.
5. Introduce TypeScript strictness progressively.
6. Add ESLint and Prettier.
7. Add Vitest and initial tests for shared logic.
8. Add Playwright for critical website journeys.
9. Strengthen CI to run type-check, lint, tests, and build.
10. Define design tokens and accessible shared UI primitives.
11. Review Vercel headers and deployment configuration.
12. Keep the existing public site working throughout.

### Phase 2 — Public website modernization

Goal: migrate the institutional site to Astro SSG while preserving its content and identity.

Tasks:
1. Create the `apps/site` workspace only after Phase 1 foundations are stable.
2. Migrate the ten pages and five locales.
3. Introduce clean locale-aware URLs.
4. Add metadata, canonical, hreflang, sitemap, and social metadata.
5. Preserve the Google Search Console token.
6. Preserve legacy URL access through a documented compatibility plan.
7. Implement accessible responsive components.
8. Optimize locale-specific font loading.
9. Validate all five languages and RTL.
10. Run browser-based regression and content checks before deployment.

### Phase 3 — B2B application discovery and MVP

Goal: define and implement one coherent professional workflow, not a broad empty platform.

Before coding:
- Identify the first user roles and organization model.
- Map one end-to-end workflow.
- Define data ownership and permissions.
- Define offline requirements and conflict behavior.
- Define data retention, export, and backup requirements.
- Validate the minimum data model with real users.

Then implement the React/Vite PWA, API, identity, and PostgreSQL incrementally.

### Phase 4 — Scientific engine and technical documentation

Goal: implement validated scientific functionality with traceability.

Tasks:
- Confirm the first species and production pathway.
- Confirm the exact scientific system and edition.
- Define inputs, units, outputs, assumptions, and limitations.
- Build golden test cases from validated examples.
- Implement deterministic calculations and model versioning.
- Add Starlight documentation when the product and developer documentation have enough substance to justify it.

### Phase 5 — Advanced intelligence, GIS, and interoperability

Only after the underlying data, workflows, and scientific models are reliable:
- Geospatial capabilities.
- External climate and satellite data.
- Standards-based interoperability.
- Advanced analytics and decision-support.
- Specialized Python workloads, if justified.

## 10. Recommended answers to open architecture decisions

These are recommended defaults for planning. They are not permissions to execute irreversible changes.

| Decision | Recommended default | Condition / caution |
|---|---|---|
| Package manager | Standardize on pnpm | Generate and validate `pnpm-lock.yaml` with a clean install and successful build before removing other lockfiles. |
| Unused dependencies | Remove only after verification | Confirm no dynamic imports, scripts, or metadata tooling depend on them. |
| GitHub Pages workflow | Convert to CI-only or disable if Vercel is sole production host | Verify current production deployment and preserve history. |
| `public/404.html` | Keep until route migration is complete | Review whether it still supports legacy GitHub Pages/hash behavior. |
| Indexability | `noindex` previews; preserve current production indexability for now | Do not disrupt existing indexing; reassess during a verified domain migration. |
| Contact | Keep mailto, WhatsApp, and copy actions for the initial public site | Add transactional email only when provider, backend, consent, and privacy handling are selected. |
| Starlight docs | Defer until Phase 4 | Do not create an empty docs app now. |
| Bronze contrast | Adjust through design tokens where needed | Verify WCAG contrast and preserve brand character. |
| `beefGenetics` image framing | Correct intentionally | Choose an appropriate aspect ratio/object position; do not crop important subject matter. |
| Database hosting | Managed PostgreSQL is the initial operational preference | Select provider and region only after reviewing data location, contracts, backups, export, security, and cost. |
| Initial scientific scope | Bovine pilot | Confirm dairy vs beef pathway and exact scientific model/edition before formula implementation. |

## 11. Collaboration protocol for AI Studio, Claude, and developers

This document must be supplied with the actual source repository when implementation is requested. The architecture document alone is not enough to safely modify code.

### 11.1 Source of truth

- The actual Git repository is the source of truth.
- Work on one designated branch per task.
- Do not let two AI tools modify the same working tree simultaneously.
- If AI Studio and Claude are both used, separate their work into distinct branches or clean copies and compare diffs before merging.
- Keep a local backup before structural migration.
- Review every changed file and run tests before accepting changes.

### 11.2 Required behavior from an AI coding assistant

Before making changes:
1. Inspect the repository and report its actual structure.
2. Identify the current branch, Git status, and available scripts if Git is available.
3. Read this architecture reference and identify the current authorized phase.
4. List the exact files it proposes to change.
5. Identify risks, assumptions, and tests.
6. Wait for approval if the task has not explicitly authorized implementation.

During implementation:
- Make only changes within the approved scope.
- Preserve all existing content, translations, scientific information, and required metadata unless explicitly authorized to change them.
- Do not invent product capabilities, customer deployments, partnerships, scientific claims, or coefficients.
- Do not delete original media masters.
- Do not add paid services, API keys, credentials, or external dependencies without approval.
- Do not deploy, commit, or push unless explicitly authorized.
- Do not claim a test passed unless it was actually run.
- Distinguish static inspection from browser testing and from production verification.

At completion, provide:
- Summary of changes.
- Exact list of modified, created, moved, and deleted files.
- Commands and tests actually run, with results.
- Known limitations and untested areas.
- Build output.
- Git diff summary, if Git is available.
- Confirmation that no deployment, commit, or push occurred unless explicitly authorized.

### 11.3 Suggested task prompt for Claude

Use this prompt when the source repository and this document are provided:

> You are the senior software architect and implementation engineer for FilaliNutri. Read `FILALINUTRI_ARCHITECTURE_MASTER.md` completely before acting.
>
> Treat it as the approved architectural direction, but respect its phased roadmap. Do not implement future phases prematurely.
>
> First inspect the actual repository, Git state, scripts, dependencies, routes, locales, assets, and current production assumptions. Report discrepancies between the repository and the architecture document.
>
> Do not modify files yet. Recommend the smallest safe next implementation task within the currently authorized phase. List exact files to change, risks, rollback approach, and acceptance tests. Wait for explicit approval.
>
> Preserve all existing scientific content, translations, real-world claims, partner references, Google Search Console verification, and original media masters. Never invent scientific coefficients or product capabilities.
>
> Do not deploy, commit, push, delete source material, provision services, or modify production settings without explicit authorization.

## 12. Immediate next actions

The recommended next sequence is:

1. Complete Phase 0 verification in the real local Git clone, especially archive ignore/tracking status and external backup.
2. Freeze a baseline copy/tag or documented commit of the current working website after verifying the repository.
3. Approve the Phase 1 toolchain decisions.
4. Execute Phase 1 as small, auditable tasks.
5. Only then begin the Astro migration in Phase 2.

**Do not begin a full monorepo rewrite, backend, database, authentication system, or scientific formula implementation as the next step.** First establish repository integrity and engineering quality.

---

## Appendix A — Known constraints and items requiring confirmation

The following are not fully verified by the available audit and must be checked against the real repository or decided by the product owner:

- Actual Git branch, remote, commit history, and whether archive files are already tracked.
- Whether a clean external backup of the original media archive exists.
- Whether Vercel is the only active production deployment.
- Whether GitHub Pages is still intentionally used.
- Current Search Console indexing and traffic status.
- Final custom domain ownership and DNS configuration, if any.
- Exact production data region and applicable legal requirements.
- Identity provider and database provider.
- First B2B user journey and role model.
- First scientific production pathway (dairy or beef) and exact reference model/edition.
- Which AI-generated visuals are approved for the public site and which claims require real documentary photographs.

## Appendix B — Change control

Any change to the architecture should be recorded as a new Architecture Decision Record (ADR) with:
- ID and date.
- Status (proposed, accepted, superseded, rejected).
- Context and problem.
- Decision.
- Alternatives considered.
- Consequences and risks.
- Migration and rollback plan.

This document should be versioned. Do not silently replace accepted decisions; update the version and explain what changed.
