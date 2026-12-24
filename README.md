# Interactive CV & Print/PDF Generator

Single-source-of-truth interactive Online CV and ATS-friendly 2-page Irish/EU PDF generator for **David Grimason** (`davidgrimason.cv`).

## Architecture
- **Stack:** Vue 3, Vite, strict TypeScript, Tailwind CSS v4, Vitest, pnpm.
- **Single Data Model:** [`src/data/profile.ts`](src/data/profile.ts) drives:
  - **CV view** (`?view=cv`): fuller history formatted for an Irish/EU 2-page A4 PDF.
  - **Resume view** (`?view=resume`): concise, recruiter-friendly scan.
  - **Expandable details:** web-only `"Show more details"` blocks per role that never clutter the default view or print output.
- **Privacy-first:** No personal email, phone number, street address, or DOB is committed to the repository.
  - For local PDF exports, copy `.env.example` to `.env.local` (gitignored) and set `VITE_CONTACT_EMAIL`, or enter an email in the non-printing **PDF email** control right before clicking **Print / Save PDF**.
- **Phase 2 Boundary:** [`src/types/matcher.ts`](src/types/matcher.ts) and [`src/data/serializeForMatcher.ts`](src/data/serializeForMatcher.ts) provide a deterministic, sanitized profile snapshot for a future standalone serverless *"Paste a JD → % match"* endpoint.

## Commands
```bash
pnpm install
pnpm dev         # Local dev server
pnpm typecheck   # Strict vue-tsc check
pnpm lint        # ESLint
pnpm test        # Vitest unit & privacy guardrail tests
pnpm build       # Production static build -> dist/
```

## Deploying to `davidgrimason.cv`
1. Push this repo to a clean GitHub repository (e.g. `grimasod/davidgrimason-cv`).
2. In **Settings → Pages**, set Source to **GitHub Actions** and configure custom domain `davidgrimason.cv` (pointing DNS away from the old DigitalOcean `grimasod/resume` app).
3. If deploying under a GitHub Pages project subpath (`grimasod.github.io/davidgrimason-cv`) before switching DNS, add repository variable `VITE_BASE_PATH=/davidgrimason-cv/`.
