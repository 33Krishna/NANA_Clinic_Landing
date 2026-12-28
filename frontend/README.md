# NANA Speech & Hearing Clinic — Frontend (Next.js)

This is the frontend web application for **NANA Speech & Hearing Clinic**, built with **Next.js App Router**, **React**, **TypeScript**, **Tailwind CSS 3**, and **shadcn/ui**.

## Tech Stack

- **Framework:** Next.js 16.x (App Router)
- **UI Library:** React 19.x, Radix UI, shadcn/ui, Lucide React, React Icons
- **Styling:** Tailwind CSS 3.4.x, `tailwindcss-animate`
- **State / Data:** TanStack React Query
- **Analytics:** Google Analytics (`gtag.js`), Facebook Pixel (`next/script`)
- **Deployment:** Vercel (native Next.js framework detection)

## Getting Started

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:8080`.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js development server on port 8080 |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server on port 8080 |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

## API Proxy & Backend Integration

- Appointment bookings submit via WhatsApp (`https://wa.me/917205454269`).
- `/api/:path*` requests are proxied to `https://nana-clinic-prateek.vercel.app/api/:path*` via `rewrites()` in `next.config.mjs`.

## Environment Variables

No `NEXT_PUBLIC_*` environment variables are currently required for the frontend build.

## Deployment (Vercel)

- **Framework Preset:** Next.js
- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Output Directory:** Default (`.next`)

See [docs/NEXTJS_MIGRATION_REPORT.md](docs/NEXTJS_MIGRATION_REPORT.md) for full migration details and rollback instructions.
