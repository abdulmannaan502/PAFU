# PAFU — Personalized Agent For U

Landing page for PAFU, an early-stage personal AI execution agent.

> Tell PAFU what you want. PAFU gets it done.

PAFU is at the ideation stage. The site communicates the intended product and the
long-term vision; it deliberately makes no claims about live integrations,
customers, revenue, partnerships or users, and every product illustration is
labelled as a concept preview.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · lucide-react

No backend, no router, no state library.

## Getting started

```bash
npm install
npm run dev
```

The dev server prints the local URL (http://localhost:5173 by default, or the
next free port).

| Script              | Purpose                                       |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Dev server with HMR                           |
| `npm run build`     | Typecheck, then build to `dist/`              |
| `npm run preview`   | Serve the production build locally            |
| `npm run typecheck` | Typecheck only                                |

## Deploying to Vercel

Zero configuration — Vercel detects Vite automatically.

1. Push the repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Accept the detected settings (build `npm run build`, output `dist`).

After the first deploy, set the absolute URL and a 1200×630 preview image in the
commented-out block in [index.html](index.html) so link previews render.

## Structure

```
index.html                  Document head: title, description, Open Graph, fonts
src/
  App.tsx                   Section order for the page
  index.css                 Theme tokens, base styles, motion
  components/
    Nav.tsx                 Sticky navbar + mobile menu
    Hero.tsx                Headline, CTAs
    ChatPreview.tsx         Animated concept preview of a PAFU conversation
    Problem.tsx             Today's flow vs. one request
    CoreIdea.tsx            Search → Apps → Chatbots → Assistants → Agents
    HowItWorks.tsx          Understand · Remember · Plan · Execute · Verify
    UseCases.tsx            Intended future capabilities by domain
    Personalization.tsx     Saved preferences and a worked example
    Autonomy.tsx            Automatic / Ask first / Always confirm
    Technology.tsx          Target architecture
    Vision.tsx              One agent across everyday domains
    WhyNow.tsx              Why the timing works
    EarlyAccess.tsx         Email capture (frontend validation only)
    Footer.tsx
    ui/                     Reveal, SectionHeading, Section, Logo
  hooks/
    usePrefersReducedMotion.ts
  lib/
    cx.ts                   className joiner
    subscribe.ts            Signup entry point — swap in a provider here
```

## Theming

All colours and fonts are CSS variables on `:root` in
[src/index.css](src/index.css) and mapped into Tailwind via `@theme inline`.
Change a variable there and the whole site follows — no utility classes need
editing.

```css
--pafu-bg: #06070b; /* page background   */
--pafu-ink: #f4f6fb; /* primary text      */
--pafu-muted: #99a0b3; /* secondary text  */
--pafu-accent: #6d8bff; /* accent, used sparingly */
```

## Early-access form

The form validates in the browser and stores nothing — remotely or locally — so
the page ships without a backend.

To connect a provider, replace the body of `subscribe()` in
[src/lib/subscribe.ts](src/lib/subscribe.ts). That file carries ready-to-adapt
snippets for Supabase, Firebase, and for Resend / ConvertKit / Mailchimp via a
serverless route (keep API keys off the client). The UI already handles the
loading, success and error states, so nothing else changes.

## Accessibility & motion

Semantic landmarks, a skip link, labelled controls, `aria-live` form feedback and
visible focus rings throughout. All animation is disabled under
`prefers-reduced-motion: reduce`, and the concept preview renders its final state
immediately.
