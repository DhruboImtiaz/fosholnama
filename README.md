# ফসলনামা (Fosholnama)

**Fair prices begin with fair measurement.** · **সঠিক মান, ন্যায্য দাম।**

Frontend-only prototype of an AI-powered agricultural quality assessment and transparent procurement platform for Bangladesh.

This repository contains a static, interactive product demonstration. All assessments, prices, analytics, and hardware connections are **simulated demo data**. There is no backend, database, live AI, payments, or device communication.

**Live frontend demo:** [https://fosholnama.netlify.app](https://fosholnama.netlify.app)  
**Video walkthrough:** [https://www.youtube.com/watch?v=jOfJPBbJT0Y](https://www.youtube.com/watch?v=jOfJPBbJT0Y)

## Prototype scope

**Frontend prototype only.** The project uses static Next.js exports, local TypeScript demonstration fixtures, scripted UI animations, and browser-only preferences (language, theme and related display settings). Browser preferences are not an application database. No functional backend, database/schema, application API integration, authentication, payment processing, AI/ML inference, computer vision implementation, or hardware communication is included.

Grain outlines, classification labels and quality reports are predefined examples. The analysis animation is scripted and does not process images. Procurement actions are simulated in client-side React state. Market prices and proposed subscription prices are illustrative, not live quotations. The optional calibrated assessment station is a future commercial concept, not a dependency of this prototype.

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

## Demo journey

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
| ChatGPT (OpenAI) | Product ideation, research assistance, technical planning, development prompts, repository review and documentation assistance |

AI assistance in developing the prototype is distinct from AI functionality in the product: no trained model or inference service is executed by this frontend. The simulated grain outputs must not be treated as measured or certified results. Any additional AI tools used by contributors should be recorded here.

### Third-party software and services

The frontend uses Next.js, React, TypeScript, Tailwind CSS, Motion, Lucide React, Recharts, Radix UI, class-variance-authority, clsx and tailwind-merge. See [package.json](./package.json) and [package-lock.json](./package-lock.json) for the declared versions and transitive dependencies. The project uses Geist, Geist Mono, Outfit and Noto Sans Bengali via Next.js font tooling, and is configured for static hosting on Netlify.

These packages, fonts and services are subject to their respective licenses and terms. Their use does not constitute a live agricultural data or AI integration.

### Visual assets and data provenance

The following inventory is based on the development asset audit. The Wikimedia source pages confirm the listed authors and licenses. No dedicated AI image-generation tools were used to create the current visual assets, according to the development audit; SVG markup and interface visuals were authored programmatically, with AI-assisted coding disclosed above.

| Asset | Source / author | License and modifications |
|-------|-----------------|---------------------------|
| `public/samples/rice-premium.jpg` | [Unsplash source image](https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1800&q=85); photographer and original photo page not established | [Unsplash License](https://unsplash.com/license); downloaded CDN image |
| `public/samples/rice-mixed.jpg` | [Uncooked brown, red and black rice.jpg](https://commons.wikimedia.org/wiki/File:Uncooked_brown,_red_and_black_rice.jpg) by [Maor X](https://commons.wikimedia.org/wiki/User:Maor_X), Wikimedia Commons | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); resized to a maximum dimension of 1800 pixels |
| `public/samples/rice-broken.jpg` | [Uncooked brown, red and black rice.jpg](https://commons.wikimedia.org/wiki/File:Uncooked_brown,_red_and_black_rice.jpg) by [Maor X](https://commons.wikimedia.org/wiki/User:Maor_X), Wikimedia Commons | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); cropped and resized to a maximum dimension of 1600 pixels; derivative distributed under the same license |
| `public/maps/bangladesh-adm.png` | [Bangladesh adm location map.svg](https://commons.wikimedia.org/wiki/File:Bangladesh_adm_location_map.svg) by NordNordWest, Wikimedia Commons | [CC BY-SA 3.0 DE](https://creativecommons.org/licenses/by-sa/3.0/de/legalcode); downloaded PNG thumbnail of the original SVG; CSS tint overlays are applied in the UI |
| `public/logos/mark.svg` | Project-authored SVG markup, also represented by the BrandMark component | No third-party image source; covered by the project license to the extent of contributor rights |
| `src/app/favicon.ico` | Default Create Next App template asset | See [Next.js MIT License](https://github.com/vercel/next.js/blob/canary/license.md); specific asset copyright holder not independently established |

The hardware station diagram, grain annotation overlays and hero texture are programmatic SVG visuals authored within the frontend. UI icons are supplied by [Lucide](https://lucide.dev/license) under its ISC License, with applicable third-party notices retained. The optional `scripts/generate-samples.mjs` utility draws illustrative grain SVGs programmatically; its generated sample files were superseded by the current JPG photographs.

The two Wikimedia rice derivatives retain CC BY-SA 4.0. The Wikimedia map retains CC BY-SA 3.0 DE; adaptations of the map remain subject to its share-alike conditions. None of these third-party images is relicensed under the project's MIT License. The Unsplash photographer's identity and original photo page remain unverified; attribution is appreciated but not required under the standard Unsplash License.

The photographs are illustrative visual assets, not a validated dataset, and the mixed and broken sample images derive from the same original photograph. Their labels, grain annotations and quality results are simulated scenarios and do not represent actual measurements of the pictured grains. Assessment records, market prices, procurement records, charts and grading outputs in `src/data/` are illustrative prototype fixtures, not field measurements, certified results or live market data.

## License

The original project source code and documentation are licensed under the [MIT License](./LICENSE). Third-party software, fonts and visual assets remain subject to their own applicable licenses; the MIT license does not confer rights over third-party materials or assets with unverified provenance.

Product concept and interface design for demonstration purposes only.
