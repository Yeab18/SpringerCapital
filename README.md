# Revenue Insights

A **Revenue Dashboard** built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Recharts**, structured using **Atomic Design** principles.

Unlike a static mock-data-only version, this one wires the dashboard up to a real (local) **API route** — `/api/revenue` — so "API Integration" isn't just a suggestion, it's already how the data flows.

## What this project does

- No landing page — `/` immediately redirects to `/dashboard`.
- `/dashboard` fetches monthly revenue for **2022, 2023, and 2024** from `app/api/revenue/route.ts` (a Next.js Route Handler), not from a direct import — so it behaves like a real API call (loading state, error state, `fetch` included).
- **Fiscal year tabs** – switch between 2022 / 2023 / 2024.
- **Visualization toggle** – switch the same data between **Bars**, **Trend** (area chart), and **Share** (pie chart) using Recharts.
- **Custom "floor" filter** – a number input hides any month whose revenue is below the value you type.
- **Metrics row** – total revenue, monthly average, and strongest month, recalculated live from the filtered data.
- Dark, teal-accented theme (as opposed to a plain light theme) just for visual variety.

## About the data

The task asked to source numbers from Kaggle. This environment doesn't have live access to download a Kaggle dataset, so the numbers in `data/revenueSeed.ts` are **hand-mocked**, but shaped after the seasonal pattern seen in public e-commerce datasets such as Kaggle's ["Online Retail II"](https://www.kaggle.com/datasets/mashlyn/online-retail-ii-uci) — a slower Q1, a mid-year plateau, and a strong Q4 build-up.

The seed data is only ever read on the server, inside `app/api/revenue/route.ts`. The browser gets it via `fetch("/api/revenue")` (see `lib/fetchRevenue.ts`), so replacing the seed with a real external API later just means changing what that route handler returns — no component needs to change.

## Project structure (Atomic Design)

```
revenue-insights/
├── app/
│   ├── page.tsx                    # No landing page — redirects to /dashboard
│   ├── layout.tsx                  # Root layout (dark theme)
│   ├── globals.css
│   ├── api/
│   │   └── revenue/
│   │       └── route.ts            # GET /api/revenue (and ?year=YYYY)
│   └── dashboard/
│       └── page.tsx                # Empty shell — just renders DashboardShell
├── components/
│   ├── ui/                         # Atoms
│   │   ├── Chip.tsx
│   │   ├── Panel.tsx
│   │   ├── NumberField.tsx
│   │   └── Eyebrow.tsx
│   ├── controls/                   # Molecules
│   │   ├── YearTabs.tsx
│   │   ├── GraphKindToggle.tsx
│   │   ├── FloorFilter.tsx
│   │   └── MetricPill.tsx
│   ├── sections/                   # Organisms
│   │   ├── ControlsBar.tsx         # Year tabs + graph toggle + floor filter
│   │   ├── MetricsRow.tsx          # Total / average / strongest month
│   │   └── RevenueChart.tsx        # The actual Recharts bar/area/pie chart
│   └── layout/
│       └── DashboardShell.tsx      # Template — fetches data, holds all state
├── data/
│   └── revenueSeed.ts              # Server-only seed data (2022–2024)
├── lib/
│   └── fetchRevenue.ts             # Client fetch wrapper around /api/revenue
└── types/
    └── revenue.ts                  # Shared TypeScript types
```

## Tech stack

- [Next.js 15](https://nextjs.org/) – App Router, Route Handlers, TypeScript
- [Tailwind CSS](https://tailwindcss.com/) – dark theme, utility classes
- [Recharts](https://recharts.org/) – Bar / Area / Pie charts
- Plain React state (`useState`/`useEffect`/`useMemo`) — no external state library

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it will redirect straight to the dashboard.

### 3. Build for production

```bash
npm run build
npm start
```

## Possible enhancements (future work)

- Swap `data/revenueSeed.ts` for a call to a real external API inside `app/api/revenue/route.ts` (the frontend wouldn't need any changes).
- Add `?year=` support to the frontend fetch to only pull the active year instead of the whole dataset.
- Persist the selected year / chart type / floor in the URL query string so a view is shareable.
