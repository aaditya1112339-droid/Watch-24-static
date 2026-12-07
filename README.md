# Watch24 — Global Events Intelligence Platform (Public Showcase)

> **Live Preview:** Enable GitHub Pages on this repository to view the static showcase (`index.html`).

Watch24 is a full-stack global intelligence web application aggregating live news reporting, interactive geospatial event mapping, natural disaster alerts, weather telemetry, World Bank demographic indicators, and multilingual intelligence briefings into a responsive dark/light interface.

> **Repository Security Architecture:** Production backend routes, authentication secrets, and API credentials are kept strictly in a separate private repository. This public repository provides the **live GitHub Pages static showcase (`index.html`)** alongside **open-source frontend architecture and UI component samples (`src/`)** for code review by engineers and hiring teams.

---

## Core Engineering Highlights

- **Interactive Geospatial Map (`src/components/WorldEventsMap.tsx`)**
  - Built with **Leaflet**, custom Natural Earth GeoJSON country boundaries, severity-coded markers (`Major`, `Moderate`, `Minor`), multi-layer toggles, region jump views, and time-window filtering (`1h` to `7d`).
- **Responsive Data Visualization (`src/components/Charts.tsx`)**
  - Theme-aware **Chart.js** (`react-chartjs-2`) bar, doughnut, and time-series charts with automatic dark/light palette adaptation.
- **Strongly Typed Domain Architecture (`src/types/watch24.ts`)**
  - End-to-end TypeScript contracts covering multilingual news feeds, geospatial events, USGS/GDACS disaster alerts, Open-Meteo weather telemetry, World Bank indicators, and user/admin workflows.
- **Resilient Media & Accessibility (`src/components/ArticleThumbnail.tsx`, `src/index.css`)**
  - Graceful fallback thumbnails with `referrerPolicy="no-referrer"`, WCAG-focused focus rings, tabular-numeral typography, and `prefers-reduced-motion` support.
- **Multilingual Support & Browser Auto-Translation**
  - Preserves `<html lang="en">` and `translate="no"` brand protection for seamless browser translation alongside in-app translation across 15 languages.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Leaflet, Chart.js, Lucide Icons
- **Backend (Private Repo):** Node.js, Express, Rate Limiting, Multi-source RSS/GDELT/USGS/GDACS/Open-Meteo/World Bank Aggregation
- **Auth & Persistence (Private Repo):** Hybrid OAuth/OTP Authentication & Cloud Firestore Synchronization

---

## Contents of This Public Repository

```text
├── index.html                          # Zero-dependency static showcase (GitHub Pages ready)
├── LICENSE                             # MIT Open Source License
├── README.md                           # Architecture & engineering overview
└── src/
    ├── index.css                       # Tailwind v4 + Leaflet adaptive theme styles
    ├── types/watch24.ts                # Core TypeScript interfaces & domain types
    └── components/
        ├── WorldEventsMap.tsx          # Interactive Leaflet + GeoJSON global events map
        ├── Charts.tsx                  # Dark/light Chart.js analytics components
        └── ArticleThumbnail.tsx        # Resilient media card with category fallbacks
```

---

## Note

The files in `src/` are code samples taken from a larger private project and are not runnable on their own (for example, `WorldEventsMap.tsx` expects a backend endpoint at `/api/countries/geojson`). The static showcase in `index.html` works standalone.

## License

Released under the [MIT License](LICENSE).
