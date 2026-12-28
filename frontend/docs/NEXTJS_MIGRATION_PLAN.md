# Next.js Migration Plan — NANA Speech & Hearing Clinic

## 1. Objective & Source of Truth

Migrate `frontend/` from **Vite 5 + React 18 + React Router DOM 6** to **Next.js 16.x (App Router) + React 19 + TypeScript**, retaining:

- Exact UI, layouts, responsive behavior, colors, typography, spacing, images, icons, and animations
- Tailwind CSS 3 (`3.4.11`) styling and CSS variables
- All existing URLs, query parameters, hash links, and blog aliases
- Existing WhatsApp appointment submission workflow (`https://wa.me/917205454269`)
- API proxy rewrite `/api/:path*` → `https://nana-clinic-prateek.vercel.app/api/:path*`
- SEO metadata (title, description, Open Graph, per-article blog metadata)
- Google Analytics (`G-22YCPSZZ7D`) and Facebook Pixel (IDs preserved verbatim: `2371832499868359` JS init, `813977738046298` `<noscript>`)
- Unchanged `backend/` directory

## 2. Repository Audit Summary

- **Branch created**: `migration/vite-to-nextjs` (from `main` at `c82065b`)
- **Runtime**: Node `v22.20.0`, npm `11.13.0`
- **Lockfiles**: `package-lock.json` (primary), `bun.lockb` (to remove after confirming unused)
- **Env vars**: No `import.meta.env` usages in `src/`
- **API calls**: No `/api/*` `fetch()` calls in `src/`; `AppointmentForm.tsx` redirects to WhatsApp
- **Vite public-dir ES imports**:
  - `src/components/BrandSlider.tsx` (7 `/images/Brands/*` imports)
  - `src/components/ChatBot.tsx` (`/images/chatbot-profile-picture.jpeg`)
- **Unused frontend dependencies** (verified zero references in `src/` and config files):
  - `@coreui/coreui`, `@coreui/react`, `@material-tailwind/react`, `nodemailer`, `react-facebook-pixel`, `install`
- **Vite/Lovable-specific packages to remove after migration**:
  - `vite`, `@vitejs/plugin-react-swc`, `lovable-tagger`, `eslint-plugin-react-refresh`, `react-router-dom`, `react-helmet`

## 3. Route Mapping Inventory

| Existing React Router Route | Next.js App Router File | View Component | Notes |
|---|---|---|---|
| `/` | `src/app/page.tsx` | `src/views/Index.tsx` | Hash scroll & reveal animations |
| `/submitPage` | `src/app/submitPage/page.tsx` | `src/views/SubmitPage.tsx` | Appointment form page |
| `/hearingAidTrial` | `src/app/hearingAidTrial/page.tsx` | `src/views/HearingAidTrial.tsx` | Brand/product accordion |
| `/blog` | `src/app/blog/page.tsx` | `src/views/BlogList.tsx` | Searchable blog index |
| `/blog/:id` | `src/app/blog/[id]/page.tsx` | `src/views/BlogPost.tsx` | `generateMetadata`, `generateStaticParams`, `notFound()` for invalid IDs |
| `/hearing-aid-clinic-bhubaneswar-guide` | `src/app/hearing-aid-clinic-bhubaneswar-guide/page.tsx` | `src/views/BlogPost.tsx` | `forcedId="hearing-aid-clinic-bhubaneswar-guide"` |
| `/cuttack/hearing-aid-center-cuttack-guide` | `src/app/cuttack/hearing-aid-center-cuttack-guide/page.tsx` | `src/views/BlogPost.tsx` | `forcedId="hearing-aid-center-cuttack-guide"` |
| `/branches` | `src/app/branches/page.tsx` | `src/views/Branches.tsx` | Wrapped in `<Suspense>` for `useSearchParams` |
| `/hearing-aid-clinic-bhubaneswar` | `src/app/hearing-aid-clinic-bhubaneswar/page.tsx` | `src/views/BhubaneswarBranch.tsx` | Dedicated branch page |
| `/hearing-aid-clinic-kataka` | `src/app/hearing-aid-clinic-kataka/page.tsx` | `src/views/CuttackBranch.tsx` | Dedicated branch page |
| `/hearing-aid-clinic-cuttack` | `src/app/hearing-aid-clinic-cuttack/page.tsx` | `src/views/CuttackBranch.tsx` | Dedicated branch page |
| `/hearing-aid-clinic-jajpur` | `src/app/hearing-aid-clinic-jajpur/page.tsx` | `src/views/JajpurBranch.tsx` | Dedicated branch page |
| `*` | `src/app/not-found.tsx` | `src/views/NotFound.tsx` | Custom 404 |

## 4. Compatibility Risks & Mitigations

1. **Next.js 16 + React 19 peer dependencies**: Verify compatibility with Radix UI, `react-day-picker`, `vaul`, `cmdk`, `recharts`, `lucide-react`, `sonner`, `next-themes`, `@tanstack/react-query`, `react-hook-form`. Upgrade only packages with strict peer mismatches.
2. **Next.js Pages Router conflict**: Relocate `src/pages/` → `src/views/` before building so Next.js does not interpret Vite page files as Pages Router routes.
3. **Duplicate Analytics**: Mount `<FacebookPixel />` once in `src/app/providers.tsx` (remove from `Index.tsx`), use `next/script`, track SPA route changes cleanly without double `init` or double `PageView`.
4. **Hydration mismatches**: Avoid rendering `window`/`document`-dependent values during SSR; keep client-only dynamic values inside `useEffect` or client-only state.
5. **Suspense boundary for `useSearchParams`**: Wrap `Branches` view in `<Suspense>` inside `src/app/branches/page.tsx`.
6. **Public image imports**: Replace ES imports of `/images/...` with string URL paths in `BrandSlider.tsx` and `ChatBot.tsx`.

## 5. Validation Checklist

- [ ] `npm run typecheck` passes with 0 errors
- [ ] `npm run lint` passes with 0 new migration errors
- [ ] `npm run build` succeeds cleanly
- [ ] All 12 routes + invalid route 404 + invalid blog ID 404 verified against production server (`next start -p 8080`)
- [ ] Metadata (`<title>`, `<meta name="description">`, OG tags) verified on home and blog routes
- [ ] `backend/` untouched in `git diff`
- [ ] `docs/NEXTJS_MIGRATION_REPORT.md` and `README.md` updated
