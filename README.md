# MY 2026 – THE JOURNEY

**AI/ML Engineer | Building with AI | Exploring Physical AI**

An interactive year-in-review: part creative year recap, part AI-engineering portfolio. It tells the story of 2026 through eight chapters: who I am, the professional journey, Physical AI, projects, the tech stack, challenges and lessons, and what comes next in 2027.

**Live:** https://surajrawani1919.github.io/my-2026-the-journey/

![MY 2026 – THE JOURNEY](public/og-image.png)

---

## Highlights

- **Typography-led cinematic hero.** The year resolves out of a blur, the title rises from masks, and a canvas neural-network particle field drifts behind a glowing outlined "2026".
- **Scroll storytelling.** Section reveals, staggered cards, a scroll-linked glowing timeline rail, a top progress bar, and an active-section indicator (a nav pill on desktop, a side rail on wide screens, a header label on mobile).
- **Original SVG visuals, no stock images.** A Physical AI data-flow pipeline with travelling pulses, sensor-rig diagrams (head and wrist cameras, IMU axes, stereo triangulation, MCAP-style streams), and an illustration for each project (YOLO-style detections, a 21-landmark hand skeleton, a SLAM trajectory, gyro-vs-prediction waveforms…).
- **Interactive tech stack.** Category filters with animated layout, plus an orbit visual that lights up the selected category.
- **Honest numbers.** Every statistic on the page is *counted from the content*. Nothing is typed in by hand (see `src/data/stats.ts`).
- **Accessible.** Semantic landmarks, a skip link, keyboard-friendly navigation, a focus-managed mobile menu (Escape closes it, the page behind becomes `inert`), AA-contrast text, and full `prefers-reduced-motion` support (canvas goes static, CSS and Framer Motion animations stop).
- **Fast.** Self-hosted variable fonts, vendor code split into long-cacheable chunks (~31 kB gzipped of app JS), and a particle canvas that pauses off-screen and in background tabs.

## Tech stack

| Area      | Choice                                                          |
| --------- | --------------------------------------------------------------- |
| Framework | React 19 + TypeScript 7                                         |
| Build     | Vite 8 (Rolldown)                                               |
| Styling   | Tailwind CSS 4 (CSS-first config, so no `tailwind.config` file) |
| Motion    | Framer Motion                                                   |
| Icons     | Lucide React                                                    |
| Fonts     | Space Grotesk, Inter, JetBrains Mono (self-hosted, Fontsource)  |
| Hosting   | GitHub Pages via GitHub Actions (Vercel / Netlify ready)        |

No backend, no database: all content lives in typed local data files.

## Getting started

Requires **Node.js 20.19+** (22 or 24 recommended).

```bash
npm install      # install dependencies
npm run dev      # start the dev server → http://localhost:5173
npm run build    # type-check + production build → dist/
npm run preview  # serve the production build locally
npm run lint     # lint with oxlint
```

## Editing the content

All personal content is centralised. **You never need to touch a component to change text.**

| File                       | What it holds                                                                        |
| -------------------------- | ------------------------------------------------------------------------------------ |
| `src/data/profile.ts`      | Name, title, company, location, hero text, introduction, focus areas, identity cards, **LinkedIn URL**, optional avatar |
| `src/data/sections.ts`     | Section order, navigation labels, eyebrows, headings (and which words get the gradient), intros |
| `src/data/journey.ts`      | Timeline, Physical AI content, projects, challenges & learnings, 2027 goals          |
| `src/data/technologies.ts` | Tech categories, icons, descriptions and items                                       |
| `src/data/stats.ts`        | "At a glance" numbers, derived automatically from the files above                    |
| `src/types/index.ts`       | TypeScript interfaces for all of the above                                           |

### Common edits

- **Add your LinkedIn.** Set `linkedinUrl` in `src/data/profile.ts`. While it is empty, LinkedIn buttons appear only in `npm run dev` (as dashed placeholders) and are hidden in production, so visitors never meet a dead link.
- **Add a photo.** Put a small square image in `public/images/` and set `avatarUrl: '/images/avatar.webp'`.
- **Add a project link.** Add `links: [{ label: 'GitHub', href: 'https://…' }]` to a project. Only add real, public URLs.
- **Feature a project.** `featured: true` makes its card span two columns on large screens.
- **Change colours or fonts.** Edit the tokens in the `@theme` block at the top of `src/styles/globals.css`.

> **Content rule:** this site only shows verified information. Don't add metrics, results, clients, or links you can't back up. If a number is unknown, leave it out.

## Architecture

```
src/
├── components/
│   ├── layout/   Navbar (+ mobile menu), Footer, PageContainer, SectionWrapper,
│   │             ScrollProgressBar, SectionIndicator, BackToTop
│   ├── ui/       GradientText, GlowCard, AnimatedCounter, ScrollIndicator,
│   │             BackgroundEffects, ParticleField, SectionHeading, Reveal,
│   │             Button, LinkedInButton, Marquee
│   └── journey/  One component per chapter, plus its visuals:
│                 HeroSection · AboutSection (IntroText, IdentityCards, YearAtGlance)
│                 JourneyTimeline · PhysicalAISection (PipelineDiagram, SensorVisual)
│                 ProjectsSection (ProjectVisual) · TechStackSection (TechOrbit)
│                 ChallengesSection · ClosingSection
├── data/         All content (see above)
├── hooks/        useScrollProgress, useReducedMotion, useActiveSection
├── lib/          motion presets, accent class maps, small utilities
├── styles/       globals.css — design tokens, utilities, components
├── types/        Shared TypeScript interfaces
├── App.tsx
└── main.tsx
```

**Design principles**

- Presentation, data and logic are separate. Components read from `src/data`, and no copy is hard-coded in the UI.
- Animation lives in one place. `src/lib/motion.ts` holds shared easings and variants, and `<MotionConfig reducedMotion="user">` in `App.tsx` handles reduced motion globally.
- Effects that run every frame (the particle canvas, counters, pointer spotlights) write straight to the DOM or canvas and never trigger React re-renders.

## Deployment

### GitHub Pages (current setup)

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. It derives the sub-path (`BASE_PATH`) and the absolute site URL (for social-preview images) from the repository name automatically, so pushing is all it takes.

### Vercel

Import the repository at vercel.com. The Vite preset is detected automatically, with no settings needed. The production URL is picked up for social previews.

### Netlify

Import the repository. `netlify.toml` already defines the build command, the publish folder and long-lived caching for hashed assets.

### Custom domain / other hosts

Run `npm run build` and upload `dist/`. Set `VITE_SITE_URL` (see `.env.example`) so Open Graph images use absolute URLs. LinkedIn requires that.

## Quality checks

Verified with headless Chrome against the production build at **375, 390, 768, 1024 and 1440 px**:

- no horizontal overflow at any width
- no console errors, page errors or failed requests
- mobile menu: opens, traps the page behind (`inert`), closes on Escape or link click, returns focus
- desktop nav active pill, tech filtering, project detail expansion and back-to-top all work
- reduced-motion mode renders all content with no errors

---

© 2026 Suraj Kumar Rawani
