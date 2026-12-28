# Next.js Migration Report — NANA Speech & Hearing Clinic

**Branch:** `migration/vite-to-nextjs` (created from `main` at `c82065b`)  
**Date:** 2026-12-28  
**Backend status:** Completely unchanged (`git diff --stat -- ../backend` is empty)

## 1. Original Architecture

- Vite 5.4.1 (`@vitejs/plugin-react-swc`, `lovable-tagger`)
- React 18.3.1, React DOM 18.3.1, TypeScript 5.5.3
- React Router DOM 6.26.2 (`BrowserRouter` + `Routes` in `src/App.tsx`, views under `src/pages/`)
- `react-helmet` for Facebook Pixel script injection and blog post `<title>` / `<meta>`
- `index.html` with Google Analytics (`gtag.js` `G-22YCPSZZ7D`), OG metadata, favicon, and Lovable `gptengineer.js`
- Dual lockfiles: `package-lock.json` and `bun.lockb`
- `vercel.json` using `@vercel/static-build`, `dist`, SPA fallback to `/index.html`, and `/api/(.*)` proxy

## 2. Final Architecture

- **Next.js 16.5.3 (App Router, Turbopack)**
- **React 19.3.1, React DOM 19.3.1**, `@types/react@19.3.4`, `@types/react-dom@19.3.0`
- Existing page components relocated from `src/pages/` → `src/views/` (preventing Pages Router conflicts)
- Native App Router routes under `src/app/` with `generateStaticParams` & `generateMetadata` for dynamic/guide blog routes and `<Suspense>` around `useSearchParams` on `/branches`
- Global root layout (`src/app/layout.tsx`) with static Metadata API and Google Analytics via `next/script`
- Global client providers (`src/app/providers.tsx`) mounting `QueryClientProvider`, `TooltipProvider`, `<FacebookPixel />` (once), `<Toaster />`, `<Sonner />`, and `<ChatBot />`
- Tailwind CSS 3.4.11 and all CSS variables/theme styles preserved verbatim
- Standardized on `npm` (`package-lock.json`); `bun.lockb` removed

## 3. Installed Framework & Upgraded Dependency Versions

Installed cleanly with **zero** `--legacy-peer-deps` or `--force` flags:

- `next`: `16.5.3` (new)
- `eslint-config-next`: `16.5.3` (new devDep)
- `react`: `18.3.1` → `19.3.1`
- `react-dom`: `18.3.1` → `19.3.1`
- `@types/react`: `18.3.3` → `19.3.4`
- `@types/react-dom`: `18.3.0` → `19.3.0`
- `lucide-react`: `0.462.0` → `^0.575.0` (React 19 peer dep)
- `next-themes`: `0.3.0` → `^0.4.6` (React 19 peer dep)
- `sonner`: `1.5.0` → `^2.0.8` (React 19 peer dep)
- `vaul`: `0.9.3` → `^1.1.2` (React 19 peer dep)
- `cmdk`: `1.0.0` → `^1.1.1` (React 19 peer dep)
- `recharts`: `2.12.7` → `^2.15.4` (React 19 peer dep, stays on v2)
- `react-day-picker`: `8.10.1` → `^9.7.0` (React 19 peer dep; `ui/calendar.tsx` updated for v9 API)
- `input-otp`: `1.2.4` → `^1.5.0` (React 19 peer dep)
- `embla-carousel-react`: `8.3.0` → `^8.6.0` (React 19 peer dep)
- `react-resizable-panels`: `2.1.3` → `^2.1.9` (React 19 peer dep, stays on v2)

## 4. Route Mapping

| URL | App Router File | View | Type |
|---|---|---|---|
| `/` | `src/app/page.tsx` | `src/views/Index.tsx` | Static |
| `/submitPage` | `src/app/submitPage/page.tsx` | `src/views/SubmitPage.tsx` | Static |
| `/hearingAidTrial` | `src/app/hearingAidTrial/page.tsx` | `src/views/HearingAidTrial.tsx` | Static |
| `/blog` | `src/app/blog/page.tsx` | `src/views/BlogList.tsx` | Static |
| `/blog/[id]` | `src/app/blog/[id]/page.tsx` | `src/views/BlogPost.tsx` | SSG (`generateStaticParams`, includes aliases; invalid ID → `notFound()` 404) |
| `/hearing-aid-clinic-bhubaneswar-guide` | `src/app/hearing-aid-clinic-bhubaneswar-guide/page.tsx` | `src/views/BlogPost.tsx` | Static + `generateMetadata` |
| `/cuttack/hearing-aid-center-cuttack-guide` | `src/app/cuttack/hearing-aid-center-cuttack-guide/page.tsx` | `src/views/BlogPost.tsx` | Static + `generateMetadata` |
| `/branches` | `src/app/branches/page.tsx` | `src/views/Branches.tsx` | Static (`<Suspense>` for `useSearchParams`) |
| `/hearing-aid-clinic-bhubaneswar` | `src/app/hearing-aid-clinic-bhubaneswar/page.tsx` | `src/views/BhubaneswarBranch.tsx` | Static |
| `/hearing-aid-clinic-kataka` | `src/app/hearing-aid-clinic-kataka/page.tsx` | `src/views/CuttackBranch.tsx` | Static |
| `/hearing-aid-clinic-cuttack` | `src/app/hearing-aid-clinic-cuttack/page.tsx` | `src/views/CuttackBranch.tsx` | Static |
| `/hearing-aid-clinic-jajpur` | `src/app/hearing-aid-clinic-jajpur/page.tsx` | `src/views/JajpurBranch.tsx` | Static |
| `*` (404) | `src/app/not-found.tsx` | `src/views/NotFound.tsx` | Custom 404 |

## 5. Files Created

- `next.config.mjs`
- `src/app/layout.tsx`
- `src/app/providers.tsx`
- `src/app/not-found.tsx`
- `src/app/page.tsx`
- `src/app/submitPage/page.tsx`
- `src/app/hearingAidTrial/page.tsx`
- `src/app/blog/page.tsx`
- `src/app/blog/[id]/page.tsx`
- `src/app/hearing-aid-clinic-bhubaneswar-guide/page.tsx`
- `src/app/cuttack/hearing-aid-center-cuttack-guide/page.tsx`
- `src/app/branches/page.tsx`
- `src/app/hearing-aid-clinic-bhubaneswar/page.tsx`
- `src/app/hearing-aid-clinic-kataka/page.tsx`
- `src/app/hearing-aid-clinic-cuttack/page.tsx`
- `src/app/hearing-aid-clinic-jajpur/page.tsx`
- `docs/NEXTJS_MIGRATION_PLAN.md`
- `docs/NEXTJS_MIGRATION_REPORT.md`

## 6. Files Modified

- `package.json`, `package-lock.json`, `tsconfig.json`, `eslint.config.js`, `components.json`, `vercel.json`, `.gitignore`, `README.md`
- Relocated `src/pages/*` → `src/views/*`
- Navigation/routing updates: `Navbar.tsx`, `Footer.tsx`, `BranchDetailCard.tsx`, `BranchLocator.tsx`, `Index.tsx`, `BlogList.tsx`, `BlogPost.tsx`, `Branches.tsx`, `NotFound.tsx`
- Asset URL updates: `BrandSlider.tsx`, `ChatBot.tsx` (Vite `/images/...` ES imports replaced with string paths)
- Analytics: `FacebookPixel.tsx` (migrated to `next/script`, deduplicated global mount & route-change `PageView`)
- `ui/calendar.tsx` (updated for `react-day-picker@9` API)
- `"use client";` directives added to interactive components, `src/components/ui/*`, and hooks

## 7. Files Removed

- `vite.config.ts`
- `index.html`
- `src/main.tsx`
- `src/App.tsx`
- `src/App.css` (unused Vite template CSS)
- `src/vite-env.d.ts`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `bun.lockb`

## 8. Dependencies Removed

**Unused frontend dependencies (0 references in `src/` and config):**
- `@coreui/coreui`, `@coreui/react`, `@material-tailwind/react`, `@hookform/resolvers`, `zod`, `nodemailer`, `react-facebook-pixel`, `install`

**Obsolete Vite / Lovable / replaced packages:**
- `vite`, `@vitejs/plugin-react-swc`, `lovable-tagger`, `eslint-plugin-react-refresh`, `react-router-dom`, `react-helmet`

## 9. API Integration & Environment Variables

- No `import.meta.env` usages existed in `src/`.
- No `/api/*` `fetch()` calls existed in `src/`; `AppointmentForm.tsx` submits directly via WhatsApp (`https://wa.me/917205454269`).
- Preserved `/api/:path*` → `https://nana-clinic-prateek.vercel.app/api/:path*` rewrite in `next.config.mjs`.

## 10. SEO & Analytics Migration

- `index.html` metadata (title, description, Open Graph, author, favicon) migrated to `metadata` in `src/app/layout.tsx`.
- `BlogPost.tsx` `<Helmet>` replaced by server-side `generateMetadata` in `src/app/blog/[id]/page.tsx`, `src/app/hearing-aid-clinic-bhubaneswar-guide/page.tsx`, and `src/app/cuttack/hearing-aid-center-cuttack-guide/page.tsx`.
- Google Analytics (`G-22YCPSZZ7D`) migrated to `next/script` (`strategy="afterInteractive"`).
- Facebook Pixel migrated to `next/script` in `FacebookPixel.tsx`, mounted **once** in `src/app/providers.tsx` (removed duplicate mount from `Index.tsx`). Both existing IDs preserved verbatim (`2371832499868359` JS init, `813977738046298` `<noscript>`).
- Lovable `gptengineer.js` script removed.

## 11. Build, TypeScript, Lint & Smoke Test Results

### Baseline (Vite)
- `tsc --noEmit -p tsconfig.app.json`: PASS (`EXIT=0`)
- `npm run lint`: 4 pre-existing errors, 6 warnings (`AppointmentForm.tsx`, `ui/command.tsx`, `ui/textarea.tsx`, `tailwind.config.ts`)
- `vite build`: PASS (`EXIT=0`, built in 9.84s)

### Migrated (Next.js 16.5.3)
- `npm run typecheck`: **PASS (`EXIT=0`)**
- `npm run build`: **PASS (`EXIT=0`)** — 22/22 static & SSG pages compiled with Turbopack
- `npm run lint`: Pre-existing errors remain plus strict React 19 `eslint-config-next@16.5.3` rules (`react/no-unescaped-entities`, `react-hooks/set-state-in-effect`, `react-hooks/purity` in pre-existing files). All `@next/next/no-html-link-for-pages` errors in `Footer.tsx` and `set-state-in-effect` in `Branches.tsx` were fixed.
- **Production server smoke tests (`next start -p 8080`)**: All 17 checks passed:
  - 15 valid routes (including alias `/blog/best-digital-hearing-aids-bhubaneswar` and `/branches?branch=kataka`) returned **HTTP 200** with `<title>` and `<meta name="description">`
  - `/this-route-does-not-exist` returned **HTTP 404**
  - `/blog/this-blog-does-not-exist` returned **HTTP 404**

## 12. Visual / Browser Testing Status

- Automated headless browser screenshot comparison across viewports was **not executed** in this environment (no Playwright/Chrome browser automation tool available in this session).
- Recommended manual QA before merging: verify visual parity at 1440px, 1024px, 768px, and 390px, test dropdown/mobile menu, hash scroll links, blog search, branch filter pills, hearing aid accordion, and `AppointmentForm` calendar popover (without sending live messages).

## 13. Vercel Deployment Settings

- **Framework Preset:** Next.js
- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Output Directory:** Default (`.next`)
- `vercel.json` simplified to `{ "framework": "nextjs" }` (API rewrite handled by `next.config.mjs`).

## 14. Remaining Items / Notes

- **Facebook Pixel ID mismatch:** `2371832499868359` (JS `init`) vs. `813977738046298` (`<noscript>`). Confirm correct ID with clinic owner.
- **Pre-existing ESLint warnings/errors:** Newly enabled `eslint-config-next@16.5.3` rules flagged pre-existing patterns (`no-unescaped-entities`, `no-explicit-any`, `no-empty-object-type`, `no-require-imports`, `react-hooks/set-state-in-effect`, `react-hooks/purity`). Not suppressed.
- **Roll back anytime:** `git checkout main` (branch `main` was never modified).
