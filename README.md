# Frizzle — Marketing Landing Page

The Frizzle marketing landing page ("The operating system for math classrooms"),
built as a production React + Vite app from the Claude Design handoff bundle.

## Stack

- **React 18** + **Vite 5** (ES modules, no transpile-in-browser)
- **lucide-react** for icons
- **Google Fonts**: Hanken Grotesk (display/body), Caveat (handwriting motif), JetBrains Mono (data)
- Design tokens in `src/styles/tokens.css`; base/layout styles in `src/styles/global.css`

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Structure

```
index.html                 # entry document + font <link>s
public/assets/             # static assets (favicon / brand mark)
src/
  main.jsx                 # ReactDOM root + global CSS imports
  App.jsx                  # page assembly
  lib/hooks.js             # useReveal (scroll reveal) + useCountUp (stat counter)
  components/
    Icon.jsx               # lucide-react wrapper (kebab-case name API)
    Logo.jsx
    Nav.jsx                # sticky, blur-on-scroll nav
    Hero.jsx               # hero + live classroom mock + "Today on Frizzle"
    Sections.jsx           # HowItWorks, Features, Schools, Privacy, CTA
    FAQ.jsx                # accordion
    Footer.jsx
  styles/
    tokens.css             # color + type + spacing design tokens
    global.css             # reset, layout primitives, shared component styles
```

## Sections

Nav · Hero · How it works · Features (for teachers / the model) · Schools &
districts · Privacy · FAQ · CTA · Footer.

> The brand mark in `public/assets/frizzle-mark.svg` is a placeholder from the
> design handoff. Swap it for the real asset when available.
