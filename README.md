# Petshed frontend

Petshed is a Next.js frontend for browsing shelter pets and exploring adoption workflows. This repository contains the site, dashboards, and fictional demo data.

## Run locally

Install dependencies with `npm ci`, then run `npm run dev` and open [http://localhost:3000](http://localhost:3000). For a production build, run `npm run build`.

This demo uses browser storage for sessions, adoptions, inquiries, and sample donations. Use fictional information while trying those flows. The demo sign-in and donation screens simulate their workflows locally.

## Connect to the backend

The backend is developed in a separate repository. Agree on an API contract first, using `lib/petshed-types.ts` and the operations exposed by `lib/petshed-store.tsx` as references for what the screens need. Keep the UI and implement the agreed API calls in place of the browser-backed store. Deploy the site and API behind one HTTPS origin, with `/api/` routed to the backend.

Start with the pet catalog, authenticated session, and adoption applications. On staging, submit an application as an adopter, review it in a separate staff session, then verify that the adopter sees the updated status. Confirm that the backend enforces roles and record ownership. When payments are integrated, mark a donation paid only after the backend verifies it with the payment provider.
