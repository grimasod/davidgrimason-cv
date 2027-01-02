# Interactive Online CV (`davidgrimason.cv`)

Single-source-of-truth interactive Online CV & Resume for **David Grimason** ([davidgrimason.cv](https://davidgrimason.cv)).

## Architecture
- **Stack:** Vue 3, Vite, strict TypeScript, Tailwind CSS v4, Vitest, pnpm.
- **Theme:** Multi-color Material IDE-inspired theme (Material Ocean/Palenight dark mode & Material Lighter light mode, with Auto/Light/Dark toggle).
- **Single Data Model:** [`src/data/profile.ts`](src/data/profile.ts) drives:
  - **Curriculum Vitae view** (`?view=cv`): fuller history and background.
  - **Resume view** (`?view=resume`): concise, recruiter-friendly scan.
  - **Expandable details:** interactive `"Show more details"` panels per role that keep the default view scannable.
- **Privacy-first:** No personal email, phone number, street address, or DOB is committed to the repository.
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

## Deploying to `davidgrimason.cv` (DigitalOcean App Platform)
Hosted as a **Static Site** component on DigitalOcean App Platform connected to `grimasod/davidgrimason-cv` (`main` branch, auto-deploy on push):
- **Build Command:** `pnpm build`
- **Output Directory:** `dist`
- **Index / Catchall Document:** `index.html`
- **CI:** GitHub Actions (`.github/workflows/ci.yml`) runs `typecheck`, `lint`, `test`, and `build` on every push and PR.
