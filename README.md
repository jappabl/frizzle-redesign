# Frizzle

A production **React + Vite** build of two Frizzle surfaces, implemented from Claude Design
handoffs on the shared Frizzle design system (warm classroom-paper canvas, confident violet,
graph-paper motif, Hanken Grotesk / Caveat / JetBrains Mono):

| Route | Surface |
|-------|---------|
| `/` | Marketing landing page ("The operating system for math classrooms") |
| `/dashboard` | Grading workspace app (workspace, analytics, history, rubrics, roster, visualization, settings, billing) |

## Stack

- **React 18** + **Vite 5**, **react-router-dom** for routing
- **lucide-react** for icons
- **Google Fonts**: Hanken Grotesk (display/body), Caveat (handwriting motif), JetBrains Mono (data)
- Design tokens in `src/styles/tokens.css`

## Develop

```bash
npm install
npm run dev      # http://localhost:5173  (/ and /dashboard)
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Screenshots

### Landing page (`/`)

![Hero: "The operating system for math classrooms" with the live classroom mock](screenshots/landing-hero.png)

![How it works: snap a stack, Frizzle reads every step, see the whole class](screenshots/landing-how-it-works.png)

![Features: Frizzle sees the thinking, with the solution-paths and model panels](screenshots/landing-features.png)

![For schools and districts: dark dashboard section with mastery stats and a roster](screenshots/landing-schools.png)

![Privacy: a single data-handling panel with FERPA / COPPA / SOC 2 badges](screenshots/landing-privacy.png)

![FAQ accordion: the questions teachers ask first](screenshots/landing-faq.png)

![Call to action: "See your first class before lunch tomorrow."](screenshots/landing-cta.png)

**Mobile** (collapsed nav + disclosure menu):

<p>
  <img src="screenshots/landing-mobile.png" width="300" alt="Landing page on mobile: hero and CTAs stacked" />
  <img src="screenshots/landing-mobile-menu.png" width="300" alt="Landing page mobile navigation menu open" />
</p>

### Dashboard (`/dashboard`)

![Grading workspace: drop-a-stack zone with the "Frizzle will" grade/feedback/rubric toggles](screenshots/dashboard-workspace.png)

![Analytics: worksheet/score/misconception KPIs, mastery distribution, top misconceptions](screenshots/dashboard-analytics.png)

![Grading history: table of recent stacks with class, pages, average, and status](screenshots/dashboard-history.png)

![Rubric history: saved rubrics mapped to standards](screenshots/dashboard-rubric.png)

![Class roster: students with mastery state, last seen, and average](screenshots/dashboard-roster.png)

![Visualization: mastery-by-class bars, a six-week score trend, and prerequisite gaps](screenshots/dashboard-visualization.png)

![Settings: grading defaults](screenshots/dashboard-settings.png)

![Billing: current plan and Frizzle Pro](screenshots/dashboard-billing.png)

**Mobile**:

<p>
  <img src="screenshots/dashboard-mobile.png" width="300" alt="Dashboard grading workspace on mobile" />
</p>

## Structure

```
index.html                 # entry document + font <link>s
public/assets/             # static assets (favicon / brand mark)
src/
  main.jsx                 # ReactDOM root + router (/, /dashboard) + global CSS
  App.jsx                  # landing page assembly
  lib/hooks.js             # useReveal (scroll reveal) + useCountUp (stat counter)
  components/              # landing: Nav, Hero, Sections, FAQ, Footer, Logo, Icon
  pages/
    Dashboard.jsx          # the grading workspace app shell + 8 views
  styles/
    tokens.css             # color + type + spacing design tokens (shared)
    global.css             # landing reset, layout primitives, shared component styles
    dashboard.css          # dashboard shell + data components
```

## Notes

- The brand mark in `public/assets/frizzle-mark.svg` is a placeholder from the design handoff.
- The dashboard sidebar shows placeholder user/account data for the demo.
- The dashboard is desktop-first (the prototype hides the sidebar below 880px); a mobile nav is a known follow-up.
