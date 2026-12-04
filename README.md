# ফসলনামা (Fosholnama)

**Fair prices begin with fair measurement.** · **সঠিক মান, ন্যায্য দাম।**

Frontend-only prototype of an AI-powered agricultural quality assessment and transparent procurement platform for Bangladesh. Built for **Aethermind 2026**.

This repository contains a static, interactive product demonstration. All assessments, prices, analytics, and hardware connections are **simulated demo data**. There is no backend, database, live AI, payments, or device communication.

**Live frontend demo:** [https://fosholnama.netlify.app](https://fosholnama.netlify.app)

## Aethermind 2026 — Round 1 scope

**Preliminary submission: frontend prototype only.** The project uses static Next.js exports, local TypeScript demonstration fixtures, scripted UI animations, and browser-only preferences (language, theme and related display settings). Browser preferences are not an application database. No functional backend, database/schema, application API integration, authentication, payment processing, AI/ML inference, computer vision implementation, or hardware communication is included.

Grain outlines, classification labels and quality reports are predefined examples. The analysis animation is scripted and does not process images. Procurement actions are simulated in client-side React state. Market prices and proposed subscription prices are illustrative, not live quotations. The optional calibrated assessment station is a future commercial concept, not a dependency of this prototype.

Functional backend, database, external application API and AI/ML work is reserved for the official product-building period beginning 11 December 2026 at 12:00 PM Bangladesh time (UTC+06:00).

## SDG alignment

Fosholnama is intended to contribute to **UN SDG 2 (Zero Hunger), Target 2.3** by supporting transparent quality assessment, market access and smallholder farmers' bargaining power. Proposed impact measures include changes in realized selling prices for equivalent-quality produce, grading consistency and the frequency of quality-related price disputes. These are future pilot metrics, not demonstrated outcomes. See the [official UN target](https://sdgs.un.org/goals/goal2).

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

The frontend prototype is deployed at [fosholnama.netlify.app](https://fosholnama.netlify.app). This repo is configured for Netlify static hosting via `netlify.toml`:

- **Build command:** `npm run build`
- **Publish directory:** `out`
- **Node:** 22

Connect the GitHub repo in the Netlify UI (or use the Netlify CLI), accept the detected settings, and deploy. No environment variables are required for the demo.

```bash
# Optional local preview with Netlify CLI
npx netlify deploy --prod --dir=out
```

## Demo journey (for judges)

Open the [deployed demo](https://fosholnama.netlify.app/) or start directly with the [dashboard](https://fosholnama.netlify.app/dashboard) or [grain assessment](https://fosholnama.netlify.app/assess).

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
- Personal image uploads and live camera capture are unavailable in this prototype; users choose from a predefined demo gallery.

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
| Live frontend | [fosholnama.netlify.app](https://fosholnama.netlify.app) |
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

## AI-assisted development and third-party disclosure

### AI tools

| Tool | Role |
|------|------|
| Cursor (AI coding assistant) | Frontend code generation, iteration, interface implementation and refactoring |
| ChatGPT (OpenAI) | Product ideation, research assistance, technical planning, development prompts, repository compliance review and documentation assistance |

AI assistance in developing the prototype is distinct from AI functionality in the product: no trained model or inference service is executed by this frontend. The simulated grain outputs must not be treated as measured or certified results. Any additional AI tools used by contributors should be recorded here.

### Third-party software and services

The frontend uses Next.js, React, TypeScript, Tailwind CSS, Motion, Lucide React, Recharts, Radix UI, class-variance-authority, clsx and tailwind-merge. See [package.json](./package.json) and [package-lock.json](./package-lock.json) for the declared versions and transitive dependencies. The project uses Geist, Geist Mono, Outfit and Noto Sans Bengali via Next.js font tooling, and is configured for static hosting on Netlify.

These packages, fonts and services are subject to their respective licenses and terms. Their use does not constitute a live agricultural data or AI integration.

### Visual assets and data provenance

| Asset | Provenance / license status |
|-------|-----------------------------|
| `public/samples/rice-premium.jpg` | Source, usage rights and whether AI-generated not yet verified |
| `public/samples/rice-mixed.jpg` | Source, usage rights and whether AI-generated not yet verified |
| `public/samples/rice-broken.jpg` | Source, usage rights and whether AI-generated not yet verified |
| `public/maps/bangladesh-adm.png` | Original map source and usage rights not yet verified |
| `public/logos/mark.svg` | Project branding asset; provenance not independently verified |
| `scripts/generate-samples.mjs` | Repository utility for drawing illustrative grain SVGs with JavaScript; not an AI/ML model |

**Outstanding before submission:** Contributors must confirm the source and reuse rights of the included visual assets, document attribution where required, and clearly label/watermark any fully AI-generated images or videos as required by the competition. Unknown provenance is not a claim of ownership, permission or AI generation.

Assessment records, market prices, procurement records, charts and grading outputs in `src/data/` are illustrative prototype fixtures, not field measurements, certified results or live market data.

## License

The original project source code and documentation are licensed under the [MIT License](./LICENSE). Third-party software, fonts and visual assets remain subject to their own applicable licenses; the MIT license does not confer rights over third-party materials or assets with unverified provenance.

Prototype prepared for Aethermind 2026. Product concept and interface design for demonstration purposes only.
