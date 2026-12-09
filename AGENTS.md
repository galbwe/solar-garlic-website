# AGENTS.md

Guidance for coding agents working on the Solar Garlic band website: a Next.js App Router site with static content, deployed as a Docker container.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Stack

- Next.js 16 (App Router, `output: 'standalone'`), React 19, TypeScript
- Tailwind CSS v4, configured in CSS (`src/app/globals.css`); there is no `tailwind.config.ts`
- Vitest + Testing Library (jsdom) for unit tests, Playwright for end-to-end tests
- Node 24 (`.nvmrc`); run `nvm use` first

## Commands

| Task | Command |
|------|---------|
| Dev server (Turbopack) | `npm run dev` |
| Build | `npm run build` |
| Unit tests | `npm test` (watch: `npm run test:watch`) |
| E2E tests | `npm run playwright` (starts the dev server unless `BASE_URL` is set) |
| Lint | `npm run lint` |
| Format | `npm run fmt` / `npm run fmt:check` |

CI (`.github/workflows/pull_request.yaml`) runs `fmt:check`, `lint`, `build` and `npm test` on every PR to `main`. Run all four before opening a PR. Lint warnings are tolerated; errors are not.

## Layout

- `src/app/` — routes: `/`, `music`, `videos`, `events`, `about`, `contact`, `success`. Page tests live in `src/app/<route>/__tests__/`.
- `src/components/` — feature components (`Nav`, `Hero`, `EventCard`, `AudioPlayer`, …).
- `src/components/ui/` — shared primitives: `PageHeader`, `Container`, `Card`, `Button`, `Input`. Use these instead of restyling one-offs.
- `src/hooks/`, `src/lib/` — hooks and plain utilities.
- `src/constants.ts` — all site content: nav items, social links, recordings, `EVENTS` (upcoming), `PAST_EVENTS`, contact info. Adding a show or song is a data change here, not a component change.
- `src/types.ts` — shared types (`Event`, accordion types, …).
- `src/fonts.ts` — `next/font/google` fonts (Noto Sans body, Teko display).
- `tests/` — Playwright specs, one per page.
- `public/` — images, audio, icons, `sitemap.xml`, `robots.txt`.
- `docs/design-audit.md` — design audit with screenshots; the source of many design issues.
- `scripts/`, `nginx/`, `Dockerfile`, `docker-compose.yaml` — build and deployment.

Import from `src` with the `@/` alias (e.g. `@/components/ui/Button`).

## Styling

- Design tokens are defined in the `@theme` block of `globals.css`: colors (`purple`, `yellow`, `lavender`, `accent`, and semantic `surface`, `surface-raised`, `border`, `muted`), `radius-card`, `radius-control`, `shadow-card`. Use the token utilities (`bg-surface`, `text-muted`, `rounded-card`, …) rather than raw hex values.
- **Breakpoints are custom and smaller than Tailwind's defaults:** `sm` 320px, `md` 425px, `lg` 768px, `xl` 1024px, `2xl` 2000px. `sm:` applies to virtually every phone, so mobile/desktop splits usually happen at `lg` or `xl`.
- Responsive layout is CSS-driven (breakpoint utilities), not JS window-size checks.
- Fonts: `font-sans` (Noto Sans) and `font-display` (Teko). Only the weights in `src/fonts.ts` are loaded; if you use a new `font-{weight}` on text in one of these fonts, add the weight there.
- Keep a sane heading hierarchy (one `h1` per page, no skipped levels); a Playwright test checks this.

## Testing

- Work test-first: write or update a failing unit test, then implement.
- Unit tests sit next to the code in `__tests__/` folders and match `src/**/*.{test,spec}.{ts,tsx}`.
- Add or update a Playwright spec in `tests/` for changes to page behavior, navigation or layout.

## Environment

- `NEXT_PUBLIC_API_HOST` (read in `src/environment.ts`) is the backend that the contact form posts to (`/api/v1/emails`). Local values go in `.env.local`, which is gitignored; never commit env files.

## Git and PRs

- Branch from `main` as `feat/<issue>-<slug>`, `fix/<issue>-<slug>` or `docs/<slug>`.
- Conventional commit subjects, lowercase, with the issue number: `fix: stop stretching the home hero image (#167)`.
- PR bodies start with `Closes #<issue>`, then list the changes, any deliberate differences from the issue, and what was tested.
- Merging to `main` builds the Docker image, pushes it to AWS ECR and deploys to EC2 (`.github/workflows/deploy.yaml`), so `main` must always build.
