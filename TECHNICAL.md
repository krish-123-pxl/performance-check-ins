# Crystal People (Lite)

A monthly check-in prototype for one manager and 20 fictional employees.

## Try the two roles

Select Maya Shah to enter a monthly review. Choose an employee and month, score Output Quality, Attendance and Teamwork from 1 to 5, and add feedback. To see an existing review immediately, sign in as Alex Chen and open the November 2026 entry. Select **Translate feedback to Hindi** to read the manager's English comment in Hindi.

## Implementation

React renders the two dashboards. Vite builds the static frontend. The manager form posts to the Supabase Data API. PostgreSQL validates the scores, stores a timestamp, and enforces one review per employee and month with a composite primary key. A failed save preserves the draft.

The employee dashboard requests reviews for the selected demo ID through a SQL function ordered by review month, newest first. These selectable accounts are for fictional data. Anyone with the publishable key can request another demo employee's history. A production system would need authenticated identities and employee-specific authorization.

## Run locally

1. Run `npm ci` and copy `.env.example` to `.env.local`. Supply the Supabase project URL and publishable key.
2. For a fresh database, run `npx supabase login`, `npx supabase link YOUR_PROJECT_REF`, then `npm run migration:run`. The assessment database is already configured.
3. Run `npm run dev`. For static hosting, run `npm run build` and publish `dist/` with the two frontend environment variables set at build time.
