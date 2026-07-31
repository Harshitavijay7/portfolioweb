# Harshita Lalwani — Portfolio

An award-winning, production-ready personal portfolio built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. Designed with a premium glassmorphism aesthetic, animated gradient blobs, cursor glow, and smooth scroll-triggered animations throughout.

**Live sections:** Hero · About · Skills · Featured Projects · GitHub (live API) · Education · Contact

---

## ✨ Features

- **Modern stack** — Next.js 15 App Router, TypeScript, Tailwind CSS
- **Premium UI/UX** — glassmorphism cards, blue/purple gradients, soft shadows, large rounded corners
- **Rich motion** — Framer Motion page/scroll animations, staggered reveals, hover micro-interactions, button ripple effect
- **Ambient background** — floating blurred gradient blobs + cursor-follow glow (desktop)
- **Animated hero** — typing effect that rotates through roles (Full Stack Developer, Java Developer, AI Enthusiast, CSE Student)
- **Skills section** — animated progress bars grouped by Frontend / Backend / Database / Tools
- **Project showcase** — 6 premium project cards with tech-stack tags, GitHub and live-demo links
- **Live GitHub stats** — fetches real profile data (repos, followers, stars, languages, pinned repos) directly from the GitHub REST API at runtime
- **Education timeline** — animated vertical timeline
- **Contact section** — contact info cards + working contact form (opens the visitor's email client with a pre-filled message)
- **Full SEO** — metadata, OpenGraph, Twitter Card, dynamic `robots.txt`, dynamic `sitemap.xml`, `manifest.json`, favicon
- **Accessible** — semantic HTML, ARIA labels, visible keyboard focus states, skip-to-content link, respects `prefers-reduced-motion`
- **Responsive** — fully responsive from mobile to large desktop
- **Deploy-ready** — zero-config deploy to Vercel

---

## 🧱 Tech Stack

| Layer       | Technology                              |
|-------------|------------------------------------------|
| Framework   | Next.js 15 (App Router, React 19)        |
| Language    | TypeScript                               |
| Styling     | Tailwind CSS 3                           |
| Animation   | Framer Motion                            |
| Icons       | Lucide React, React Icons                |
| Fonts       | Space Grotesk (display), Inter (body), JetBrains Mono (utility) |
| Deployment  | Vercel                                   |

---

## 📁 Folder Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, OG/Twitter cards
│   ├── page.tsx            # Homepage — composes all sections
│   ├── globals.css         # Tailwind base + custom keyframes/utilities
│   ├── robots.ts           # Dynamic robots.txt
│   └── sitemap.ts          # Dynamic sitemap.xml
├── components/
│   ├── ui/
│   │   ├── Button.tsx      # Ripple-effect button + LinkButton
│   │   ├── Container.tsx   # Max-width layout wrapper
│   │   ├── GlassCard.tsx   # Reusable glassmorphism card
│   │   └── SectionHeading.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── GithubStats.tsx     # Live GitHub API integration
│   ├── Education.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── FloatingBlobs.tsx   # Ambient background blobs
│   └── CursorGlow.tsx      # Mouse-follow gradient glow
├── hooks/
│   ├── useTypingEffect.ts
│   └── useMousePosition.ts
├── lib/
│   └── data.ts             # Single source of truth: skills, projects, education, site info
├── types/
│   └── index.ts            # Shared TypeScript interfaces
├── utils/
│   └── cn.ts                # Tailwind class-merging helper
├── public/
│   ├── images/
│   ├── icons/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── manifest.json
│   └── resume.pdf
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
├── vercel.json
└── package.json
```

---

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

---

## ☁️ Deployment (Vercel)

This project deploys to Vercel with zero configuration:

1. Push this repository to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — click **Deploy**.

Or deploy from the CLI:

```bash
npm i -g vercel
vercel
```

---

## ✏️ Customizing Content

All editable content lives in **`lib/data.ts`** — name, roles, bio, skills, projects, education, and contact details. Update the `SITE` object, `SKILLS`, `PROJECTS`, `EDUCATION`, and `ABOUT_TIMELINE` arrays to personalize the site without touching any component code.

To update the résumé, replace `public/resume.pdf` with your own file (keep the same filename, or update the link in `components/Hero.tsx`).

The GitHub section (`components/GithubStats.tsx`) fetches live data for the username set in `SITE.githubUsername` — no API key required (uses GitHub's public REST API).

---

## ♿ Accessibility & Performance

- Semantic landmarks (`header`, `main`, `footer`, `nav`) and ARIA labels on icon-only controls
- Visible focus rings on all interactive elements
- `prefers-reduced-motion` respected — animations are disabled for users who request it
- Images use `next/image` for automatic optimization and lazy loading
- Fonts are self-hosted via `next/font` with `display: swap`

---

Built with care by **Harshita Lalwani**.
