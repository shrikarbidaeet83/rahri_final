# Migration Plan: localStorage -> API + Database

Last updated: February 26, 2026

This document records migration status from localStorage/static data to backend APIs backed by DB/object storage.

## 0) Implementation Status Snapshot

Status as of February 26, 2026:

- Frontend contract prep and UI alignment: `Completed`
- Phase 0 (backend readiness): `In progress` (specs/schema/validation prepared)
- Phase 1 (read-path dual mode): `Not started in frontend code`
- Phase 2 (write-path migration): `Not started in frontend code`
- Phase 3 (cleanup/cutover): `Not started`

Prepared and available:
- API contract: `docs/backend-openapi.yaml`
- DB schema: `docs/backend-schema.sql`
- Validation rules: `docs/backend-validation-matrix.md`
- Data model reference: `docs/backend-data-models.md`

## 1) Current State (Source of Truth)

- Admin and public runtime data are still served from localStorage/static-data paths in frontend.
- Backend contracts (OpenAPI + SQL schema + validation matrix) are finalized for implementation.
- Media upload contract is prepared for object storage migration.

## 2) Target State

- Source of truth (target): backend API + PostgreSQL + object storage (S3/R2/GCS).
- Frontend:
  - Reads from API by default.
  - Optional local fallback for legacy compatibility only.
- Media:
  - Upload to object storage via pre-signed URLs.
  - Persist URL and metadata in DB.

## 3) Compatibility Requirements (must keep)

1. Property `projectStatus` values remain exactly:
   - `Upcoming`, `Pre-launch`, `Ready to Move`, `Ready Possession`
2. Public property list displays only records with lifecycle `status=active`.
3. Home page shows featured-only properties (`isFeatured=true`).
4. Blog list/public detail show only `published=true`.
5. Careers application file policy remains:
   - file types: PDF/DOC/DOCX
   - max size: 5 MB

## 4) Migration Phases

## Phase 0: Backend readiness (In progress)

- Implement endpoints from `docs/backend-openapi.yaml`.
- Create schema from `docs/backend-schema.sql`.
- Implement validation from `docs/backend-validation-matrix.md`.
- Implement file upload flow:
  - `POST /api/uploads/presign`
  - client uploads directly to object storage
  - final URL saved in resource payload

Status notes:
- CRUD endpoints return stable response shapes.
- IDs are UUIDs.
- Pagination and filter params are operational.

## Phase 1: Read-path dual mode (frontend safe) (Pending)

- Add feature flag:
  - `NEXT_PUBLIC_DATA_SOURCE=local|api|hybrid`
- In each domain service (`property/blog/job/testimonial/lead`):
  - `api` mode: read from API.
  - `local` mode: existing localStorage/static behavior.
  - `hybrid` mode: API first, fallback to local/static.

Status notes:
- Public pages render from API without visual regression.
- Admin lists match API data.

## Phase 2: Write-path migration (Pending)

- Admin create/update/delete actions switch from `saveToStorage(...)` to API calls.
- Public form submit actions (`leads`, `jobApplications`) switch to API posts.
- Continue writing activity logs to backend.

Status notes:
- No admin write operation depends on localStorage.
- CSV exports use API data only.

## Phase 3: Data backfill and cleanup (Pending)

- One-time import script:
  - Reads each localStorage payload export.
  - Upserts into DB preserving slugs and timestamps.
- Remove localStorage data dependencies from services.
- Keep wishlist local if no auth/session backend yet.

Status notes:
- `localStorage` is no longer used for core CMS data.
- static fallback is disabled in production.

## 5) LocalStorage to API Mapping

| localStorage Key | API Entity | DB Table(s) |
|---|---|---|
| `properties` | `/api/admin/properties` | `properties` + child tables |
| `blogs` | `/api/admin/blogs` | `blogs`, `blog_blocks` |
| `jobs` | `/api/admin/jobs` | `jobs` |
| `testimonials` | `/api/admin/testimonials` | `testimonials` |
| `leads` | `/api/admin/leads` | `leads` |
| `jobApplications` | `/api/admin/job-applications` | `job_applications` |
| `activityLogs` | `/api/admin/activity-logs` | `activity_logs` |
| `wishlist` | optional API | `wishlists`, `wishlist_items` (if implemented) |

## 6) Service-by-Service Migration Tasks (Planned)

## 6.1 `property.service.ts`

- Replace internal local read with:
  - `GET /api/properties` for lists
  - `GET /api/properties/{slug}` for detail
- Preserve current filter semantics:
  - `location`, `bhkTypes[]`, `statuses[]`, `budgets[]`, `featuredOnly`

## 6.2 `blog.service.ts`

- Replace local read with:
  - `GET /api/blogs?published=true`
  - `GET /api/blogs/{slug}`
- Keep block normalization server-side as source of truth.

## 6.3 `job.service.ts`

- Replace local read with:
  - `GET /api/jobs`
- Keep output shape compatible with existing public UI.

## 6.4 `lead.service.ts`

- Replace local write with:
  - `POST /api/leads`
- Keep success response shape `{ success: true }` compatible in frontend adapter.

## 6.5 Careers application submit

- Replace local write with:
  - `POST /api/job-applications` multipart upload
- Store resume metadata (name/mime/size/url).

## 6.6 Admin pages

- Replace `getFromStorage/saveToStorage` in admin pages with API service methods.
- Keep optimistic UI optional; fallback to refetch on success.

## 7) Media Migration Strategy

Current issue:
- Images and PDFs are often data URLs in localStorage (heavy and quota-prone).

Target:
- Object storage URL in DB.

Recommended flow:
1. Admin chooses file.
2. Frontend asks backend for pre-signed upload URL.
3. Frontend uploads directly to storage.
4. Frontend sends final resource payload with uploaded URL.

Benefits:
- Smaller payloads
- Better performance/cache/CDN
- No localStorage quota failures

## 8) Rollback Plan

If API outage occurs during migration:

1. Set `NEXT_PUBLIC_DATA_SOURCE=local` via env/config.
2. Frontend uses existing local/static read paths.
3. Pause admin writes (or queue writes) until API recovers.

## 9) Data Quality and Observability Checks

Before production cutover, monitor:

1. Property count parity:
   - local export count vs API count
2. Featured property parity:
   - home cards from API match expected featured list
3. Blog visibility parity:
   - only published blogs returned publicly
4. Leads/job applications write success:
   - success rate, validation errors, file upload failures
5. Page load impact:
   - API latency and image CDN response times

## 10) Practical Cutover Checklist

1. Backend endpoints deployed and tested against OpenAPI.
2. DB migrations applied.
3. Object storage and pre-signed uploads enabled.
4. Feature flag enabled in staging (`hybrid` then `api`).
5. Smoke tests passed for:
   - home, projects, project detail, blogs, careers
   - admin CRUD: properties/blogs/jobs/testimonials
   - leads and job applications
6. Production rollout with monitoring.
7. Remove local data dependency after stabilization window.
