# New Feature Request

Use this template when requesting a new feature implementation across the CommerceCore frontend and/or backend.

## Module
Which module does this belong to?
(Authentication / Products / Cart / Orders / Categories / Banners / Search / Filter / Ratings / Pricing / Other)

## Layers Affected
- [ ] Frontend (React component / page / service)
- [ ] Backend (route / controller / service / model)
- [ ] Database (new table / schema change / index)

## Description
What should this feature do? What problem does it solve?

## API Endpoint (if backend change)
- Method: GET / POST / PUT / DELETE
- Path: /api/v1/...
- Auth Required: Yes / No
- Request body / query params:
- Expected response:

## Frontend Component (if frontend change)
- Component name:
- Which page uses it:
- Props it accepts:
- Data it fetches:

## Database Change (if schema change)
- New table / modified table:
- New columns / indexes:

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Architecture Rules (always apply)
- Functional components only (frontend)
- Service layer for business logic (backend)
- Parameterized queries only (database)
- Standardized response format: `{ status, message, data, pagination? }`
- Loading + error states (frontend)
- Input validation before DB operations (backend)
- No hardcoded URLs or secrets anywhere
