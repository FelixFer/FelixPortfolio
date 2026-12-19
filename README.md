# Felix Ferdinand | Portfolio

Personal portfolio website for **Felix Ferdinand**, Software Engineer and AI Master's Student at National Dong Hwa University. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and SCSS Modules.

[![Live](https://img.shields.io/badge/Live-felixferdinand.vercel.app-00b4d8?style=flat-square&logo=vercel)](https://felixferdinand.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + SCSS Modules |
| Icons | react-icons |
| Font | Inter (self-hosted via `next/font`) |
| Deployment | Vercel |
| Container | Docker (multi-stage standalone build) |

---

## Features

- **Responsive split-screen layout**: sticky desktop masthead with constrained `max-w-screen-xl` shell, reflowing cleanly down to 320px phones with labeled bottom navigation.
- **LinkedIn-style grouped work timeline**: multi-role progression at the same company connected with a vertical timeline rail, plus a separate Campus & Organizations section.
- **Featured projects + `/archive` route**: curated homepage highlights with accessible screenshot gallery modals (keyboard + swipe support) and a full archive table of all projects.
- **Print-ready `/resume` page**: web-accessible resume with one-click Print / Save as PDF.
- **SEO & Accessibility**: Open Graph card, Twitter Card, Schema.org Person JSON-LD, sitemap, robots.txt, skip link, keyboard focus rings, and `prefers-reduced-motion` support.
- **Pokédex easter egg**: click the name in the sidebar to browse all 151 Gen 1 Pokémon (data from PokéAPI).

---

## Project Structure

```text
src/
├── app/                      # Next.js App Router pages and metadata routes
│   ├── layout.tsx            # Root layout, metadata, JSON-LD injection
│   ├── page.tsx              # Home page (Server Component)
│   ├── archive/page.tsx      # Full project archive table
│   ├── resume/page.tsx       # Print-ready resume page
│   ├── robots.ts             # robots.txt route
│   └── sitemap.ts            # sitemap.xml route
├── assets/img/               # Statically imported project screenshots
├── components/               # Reusable UI primitives
│   ├── Carousel/             # Accessible keyboard & swipe image carousel
│   ├── CursorSpotlight/      # rAF CSS-variable desktop pointer spotlight
│   ├── Modal/                # Portal dialog with focus trap & Escape close
│   └── TechBadge/            # Technology pill badge
├── data/                     # Static structured content
│   ├── experience.ts
│   ├── organizations.ts
│   └── projects.ts
├── features/                 # Domain-specific sections
│   ├── about/
│   ├── experience/
│   ├── organizations/
│   ├── projects/
│   ├── pokedex/              # Gen 1 Pokédex easter egg
│   └── resume/
├── layout/                   # Page-shell components (PortfolioShell, Sidebar, MobileNav, Footer, GoToTop, SocialIcons, JsonLd)
├── lib/site.ts               # Shared site URL and metadata constants
├── styles/                   # Global SCSS entry, variables, base rules
├── types/pokemon.ts          # PokéAPI TypeScript types
└── utils/                    # Social links and Pokédex type color map
```

---

## Getting Started

### Prerequisites

- Node.js 20.9+
- npm

### Install & run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

---

## Docker

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000).

---

## Adding Content

- **Work experience**: edit [`src/data/experience.ts`](src/data/experience.ts). Add multiple entries to `roles` inside one `ExperienceGroup` to display a vertical company timeline.
- **Campus & organizations**: edit [`src/data/organizations.ts`](src/data/organizations.ts).
- **Projects**: add screenshots to `src/assets/img/`, import them in [`src/data/projects.ts`](src/data/projects.ts), and set `featured: true` to display on the homepage (all entries appear on `/archive`).

---

## License

[MIT](LICENSE)
