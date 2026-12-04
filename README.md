# ফসলনামা (Fosholnama)

**Fair prices begin with fair measurement.** · **সঠিক মান, ন্যায্য দাম।**

Frontend-only prototype of an AI-powered agricultural quality assessment and transparent procurement platform for Bangladesh. Built for **Aethermind 2026**.

This repository contains a static, interactive product demonstration. All assessments, prices, analytics, and hardware connections are **simulated demo data**. There is no backend, database, live AI, payments, or device communication.

## Stack

- Next.js 16 (App Router) with `output: "export"` for static hosting
- TypeScript (strict)
- Tailwind CSS v4
- Motion (Framer Motion)
- Lucide React
- Recharts
- Radix UI primitives + custom design system

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production static build

```bash
npm run build
```

Static assets are emitted to the `out/` directory and can be served from any static host.

```bash
npx serve out
```

### Deploy on Netlify

This repo is already configured for Netlify static hosting via `netlify.toml`:

- **Build command:** `npm run build`
- **Publish directory:** `out`
- **Node:** 22

Connect the GitHub repo in the Netlify UI (or use the Netlify CLI), accept the detected settings, and deploy. No environment variables are required for the demo.

```bash
# Optional local preview with Netlify CLI
npx netlify deploy --prod --dir=out
```

## Demo journey (for judges)

1. `/` — Landing page and product story  
2. `/onboarding` or `/dashboard` — Enter the workspace  
3. `/assess` — Start a milled-rice demo assessment  
4. Choose a predefined sample → image checks → `/assess/analyzing`  
5. `/assess/results` — Quality report, annotations, indicative pricing  
6. `/compare` — Compare higher- vs lower-quality lots  
7. `/market` — Simulated market intelligence  
8. `/procurement` — Enterprise procurement workspace  
9. `/hardware` — Optional future assessment station concept  
10. `/pricing` — Proposed freemium / subscription hypotheses  

## Routes

| Route | Description |
|-------|-------------|
| `/` | Public marketing site |
| `/onboarding` | Multi-step language / role / commodity / location setup |
| `/dashboard` | Intelligence overview, KPIs, charts, recent assessments |
| `/assess` | Grain assessment wizard |
| `/assess/analyzing` | Simulated computer-vision sequence |
| `/assess/results` | Detailed quality report |
| `/compare` | Sample comparison workspace |
| `/market` | Market intelligence |
| `/history` | Assessment archive |
| `/procurement` | Procurement management |
| `/analytics` | Advanced analytics |
| `/hardware` | Future hardware concept |
| `/pricing` | Proposed subscription plans |
| `/settings` | Preferences, theme, EN/BN language |
| `/about` | Methodology and prototype disclaimer |

## Mock data

Centralized under `src/data/`:

- `mock-assessments.ts` — 15 consistent assessment records  
- `mock-samples.ts` — Three rice scenarios with annotations  
- `mock-market.ts` — Regional prices and trends  
- `mock-procurement.ts` / `mock-suppliers.ts`  
- `mock-analytics.ts` / `mock-pricing.ts` / `mock-hardware.ts`  
- `translations.ts` — English / Bengali UI strings  

Values are shared across dashboard, history, results, and comparison so the same assessment ID always shows the same metrics.

## Important limitations

- Smartphone photography **cannot** determine moisture, chemical contamination, internal defects, or lab-grade purity.
- Grades and prices are **illustrative**, not official certification or guaranteed market prices.
- Optional hardware is a **future product concept** and is not required for the core software demo.
- Uploading a personal image does not trigger real analysis in prototype mode.

## Project structure

```
src/
  app/                 # App Router pages (static)
  components/          # UI, layout, domain views
  context/             # Client preferences & demo state
  data/                # Typed mock datasets + i18n
  hooks/ lib/ types/   # Shared utilities and types
public/
  samples/             # Demonstration grain photos
  maps/                # Curated Bangladesh location map
  logos/               # Brand mark
```

## Netlify

| Setting | Value |
|---------|-------|
| Build command | `npm run build` |
| Publish directory | `out` |
| Node version | `22` |

Configured in [`netlify.toml`](./netlify.toml).

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local development server |
| `npm run build` | Static production export |
| `npm run lint` | ESLint |
| `npm start` | Serve a prior Next build (optional; prefer `out/` for static) |

## License / attribution

Prototype prepared for Aethermind 2026. Product concept and interface design for demonstration purposes only.
