# Petshed backend handoff

This folder is the root of your teammate's future repository. The Next.js site uses demo records and browser storage. The backend work starts here with a new API and database.

## Files your teammate owns

| Location | Contents to implement and commit |
| --- | --- |
| `src/` | API routes, request validation, authentication and sessions, role and record access checks, and business logic |
| `db/migrations/` | Database schema and versioned migrations. Use fictional data for development seeds. |
| `docs/openapi.yaml` | API paths, request and response schemas, session behavior, and error responses agreed with the frontend owner |
| Repository root | Runtime and dependency configuration, lockfile, `.env.example` with placeholders, and local and deployment instructions |

Use the frontend's `lib/petshed-types.ts` and `lib/petshed-store.tsx` as references for what the screens need. Define public API response types separately so credentials, password hashes, and private records stay on the server. Store production credentials in the hosting environment.

## Integration order

1. Agree on the API contract and implement pet listings, sign-in, and the current session. Enforce the adopter, staff, and admin roles on the server.
2. Implement applications and staff review, then appointments, favorites, adoption records, reports, and contact inquiries. Verify that an adopter sees a status update made by staff in a separate session.
3. If donations are enabled, implement provider checkout and verify payment events on the server before reporting a successful donation.

For staging and production, run the database migrations and route HTTPS `/api/` traffic to this service. Verify the frontend and backend together with separate adopter and staff accounts before launch.
