# Backend Validation Matrix (Frontend-Compatible)

Last updated: February 26, 2026

Purpose:
- Align backend validation with current frontend behavior.
- Prevent API validation from breaking existing UI flows during migration.

## Legend

- `FE`: Current frontend behavior
- `BE Rule`: Recommended backend validation
- `Error Code`: Suggested machine-readable code

## 1) Property

| Field | FE | BE Rule | Error Code |
|---|---|---|---|
| `slug` | Auto-generated from title, lowercase kebab | Required, regex `^[a-z0-9]+(?:-[a-z0-9]+)*$`, unique | `INVALID_SLUG`, `DUPLICATE_SLUG` |
| `status` | Select input | Must be one of `active/inactive/sold` | `INVALID_STATUS` |
| `projectStatus` | Select input (4 options) | Must be one of `Upcoming/Pre-launch/Ready to Move/Ready Possession` | `INVALID_PROJECT_STATUS` |
| `isFeatured` | Checkbox | Boolean required | `INVALID_FEATURED_FLAG` |
| `basic.title` | Required by admin UX | Required, trim, 1..150 chars | `INVALID_TITLE` |
| `basic.location` | Required by admin UX | Required, trim, 1..150 chars | `INVALID_LOCATION` |
| `basic.price` | Required by admin UX | Required, trim, 1..120 chars | `INVALID_PRICE` |
| `overview` | Required by admin UX | Required, trim, 1..5000 chars | `INVALID_OVERVIEW` |
| `gallery` | Uploaded images list | Array with at least 1 URL on create | `INVALID_GALLERY` |
| `gallery[]` | Data URL allowed in FE | For API mode, accept HTTP(S)/CDN URLs only | `INVALID_IMAGE_URL` |
| `galleryCategories[].label` | Free text/preset tab | 1..80 chars, unique per property | `INVALID_GALLERY_LABEL` |
| `galleryCategories[].images[]` | Uploaded images | Valid URL, max count by policy | `INVALID_GALLERY_IMAGE` |
| `budgetRange` | Filter options on public page | Optional, 1..80 chars; prefer controlled vocabulary | `INVALID_BUDGET_RANGE` |
| `bhkTypes` | Derived from floor plans in admin | Optional, 1..60 chars | `INVALID_BHK_TYPES` |
| `carpetArea` | Text | Optional, 1..80 chars | `INVALID_CARPET_AREA` |
| `highlights[]` | Optional list | Optional array, each 1..200 chars | `INVALID_HIGHLIGHT` |
| `amenities[].name` | Required if amenity row exists | Trimmed non-empty, 1..80 chars | `INVALID_AMENITY` |
| `amenities[].icon` | Optional | Optional, default `default`, 1..80 chars | `INVALID_AMENITY_ICON` |
| `specifications[].label` | Optional rows | If present, 1..120 chars | `INVALID_SPEC_LABEL` |
| `specifications[].value` | Optional rows | If present, 1..300 chars | `INVALID_SPEC_VALUE` |
| `floorPlans[].type` | Select | Must match enum | `INVALID_FLOORPLAN_TYPE` |
| `floorPlans[].image` | Upload image | Valid URL required if plan exists | `INVALID_FLOORPLAN_IMAGE` |
| `floorPlans[].area` | Text | Required if plan exists, 1..80 chars | `INVALID_FLOORPLAN_AREA` |
| `floorPlans[].price` | Optional | Optional, <=120 chars | `INVALID_FLOORPLAN_PRICE` |
| `nearbyLocations[].type` | Select | Must match enum | `INVALID_NEARBY_TYPE` |
| `nearbyLocations[].name` | Text | Required if nearby row exists, 1..120 chars | `INVALID_NEARBY_NAME` |
| `nearbyLocations[].distance` | Text | Required if nearby row exists, 1..50 chars | `INVALID_NEARBY_DISTANCE` |
| `brochureUrl` | File upload to data URL today | In API mode, require file URL only | `INVALID_BROCHURE_URL` |
| `mapUrl` | Paste iframe or URL | Validate URL; optionally allow only maps domains | `INVALID_MAP_URL` |
| `seo.metaTitle` | Optional | Optional, <=160 chars | `INVALID_META_TITLE` |
| `seo.metaDescription` | Optional | Optional, <=300 chars | `INVALID_META_DESCRIPTION` |

## 2) Blog

| Field | FE | BE Rule | Error Code |
|---|---|---|---|
| `author` | Required by admin | Required, trim, 1..120 chars | `INVALID_AUTHOR` |
| `published` | Toggle (yes/no) | Required boolean | `INVALID_PUBLISHED_FLAG` |
| `blocks` | Required >=1 after sanitize | Required non-empty array | `INVALID_BLOCKS` |
| `blocks[].type` | `title/text/image` | Enum only | `INVALID_BLOCK_TYPE` |
| `blocks[].value` | Trimmed client-side | Required after trim, max 12000 chars | `INVALID_BLOCK_VALUE` |
| image block value | URL/data/blob allowed FE | For API mode accept HTTP(S)/CDN only | `INVALID_BLOCK_IMAGE_URL` |
| `slug` | Derived on frontend today | Backend should generate and enforce unique slug | `DUPLICATE_BLOG_SLUG` |

## 3) Job Posting

| Field | FE | BE Rule | Error Code |
|---|---|---|---|
| `title` | Required | Required, trim, 1..140 chars | `INVALID_JOB_TITLE` |
| `location` | Required | Required, trim, 1..140 chars | `INVALID_JOB_LOCATION` |
| `experience` | Optional text | Optional, <=140 chars | `INVALID_JOB_EXPERIENCE` |
| `description` | Optional textarea | Optional, <=5000 chars | `INVALID_JOB_DESCRIPTION` |
| `responsibilities` | Optional newline text | Optional, <=5000 chars | `INVALID_JOB_RESPONSIBILITIES` |
| `requirements` | Optional newline text | Optional, <=5000 chars | `INVALID_JOB_REQUIREMENTS` |
| `benefits` | Optional newline text | Optional, <=5000 chars | `INVALID_JOB_BENEFITS` |

## 4) Lead (Contact Forms)

| Field | FE | BE Rule | Error Code |
|---|---|---|---|
| `name` | Required in modal + section | Required, trim, 1..120 chars | `INVALID_LEAD_NAME` |
| `phone` | Required in modal + section | Required, 7..20 chars, allow `+` and digits | `INVALID_LEAD_PHONE` |
| `email` | Optional in most forms | Optional, valid email format, <=254 chars | `INVALID_LEAD_EMAIL` |
| `message` | In one modal can be empty | Decide policy: required recommended 1..3000 chars | `INVALID_LEAD_MESSAGE` |
| `rooms` | Optional select | Optional, <=50 chars | `INVALID_LEAD_ROOMS` |
| `location` | Optional select | Optional, <=120 chars | `INVALID_LEAD_LOCATION` |

## 5) Job Application

| Field | FE | BE Rule | Error Code |
|---|---|---|---|
| `jobTitle` | Snapshot from selected job | Required, trim, 1..140 chars | `INVALID_APPLICATION_JOB_TITLE` |
| `name` | Required | Required, trim, 1..120 chars | `INVALID_APPLICATION_NAME` |
| `phone` | Required | Required, 7..20 chars | `INVALID_APPLICATION_PHONE` |
| `email` | Required | Required valid email, <=254 chars | `INVALID_APPLICATION_EMAIL` |
| `qualification` | Required | Required, trim, 1..200 chars | `INVALID_APPLICATION_QUALIFICATION` |
| `resume` | Required file | Required upload | `RESUME_REQUIRED` |
| `resume mime` | FE allows PDF/DOC/DOCX | Allow `application/pdf`, `application/msword`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document` | `INVALID_RESUME_TYPE` |
| `resume size` | FE max 5 MB | Enforce <= 5 MB on backend too | `RESUME_TOO_LARGE` |

## 6) Testimonial

| Field | FE | BE Rule | Error Code |
|---|---|---|---|
| `name` | Required | Required, trim, 1..120 chars | `INVALID_TESTIMONIAL_NAME` |
| `description` | Required | Required, trim, 1..2000 chars | `INVALID_TESTIMONIAL_DESCRIPTION` |
| `rating` | Defaults to 5, normalized in FE | Integer 1..5 | `INVALID_TESTIMONIAL_RATING` |

## 7) Activity Logs

| Field | FE | BE Rule | Error Code |
|---|---|---|---|
| `action` | Free text from FE logger | Required, trim, 1..300 chars | `INVALID_ACTIVITY_ACTION` |
| `timestamp` | Server/client ISO | Prefer backend-generated `createdAt` | `INVALID_ACTIVITY_TIMESTAMP` |

## 8) API-Wide Validation Rules

| Rule | Recommendation | Error Code |
|---|---|---|
| Unknown fields | Reject on write endpoints (`additionalProperties: false`) | `UNKNOWN_FIELD` |
| String trimming | Trim all text fields server-side | `INVALID_TEXT_VALUE` |
| Empty arrays | Accept for optional collections | - |
| Date filters | `fromDate/toDate` must be valid ISO dates | `INVALID_DATE_RANGE` |
| Pagination | `page>=1`, `1<=limit<=200` | `INVALID_PAGINATION` |

## 9) Error Response Shape (recommended)

```json
{
  "success": false,
  "error": "Validation failed",
  "code": "INVALID_LEAD_PHONE",
  "details": {
    "field": "phone",
    "message": "Phone must be between 7 and 20 characters"
  }
}
```

