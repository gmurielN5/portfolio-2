# Portfolio

Personal portfolio of Muriel Ganne.

## Stack

- **Next.js 16** (App Router, Turbopack, Server Actions) · **React 19** · **TypeScript 6** (strict)
- **Tailwind CSS 4** (CSS-first `@theme` config in `src/app/globals.css`)
- **React Three Fiber 9** + **drei 10** + **Rapier** physics for the hero scene
- **GSAP 3** (`@gsap/react` / `useGSAP`, ScrollTrigger) + **Lenis** smooth scroll
- **Nodemailer** + **zod** for the contact form (Server Action, no API route)
- ESLint 9 flat config (`eslint-config-next`) · Prettier 3 + Tailwind plugin

## Getting started

Requires Node 20.9+ (Node 24 recommended, see `.nvmrc`).

```bash
npm install
cp .env.example .env.local   # fill in Gmail OAuth2 credentials
npm run dev
```

| Script              | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Dev server on http://localhost:3000 |
| `npm run build`     | Production build                    |
| `npm start`         | Serve the production build          |
| `npm run lint`      | ESLint                              |
| `npm run typecheck` | `tsc --noEmit`                      |
| `npm run format`    | Prettier                            |

## Structure

```
src/
  app/            layout, page, not-found, server actions, global styles
  components/
    hero/         R3F canvas, physics bounds, word spheres
    work/         horizontal project gallery
    contact/      contact section + form
    cursor/       custom cursor + context
  lib/            gsap setup, mailer, project data
public/
  fonts/          Bebas Neue (used by the 3D text)
  images/         project screenshots
```

Projects are edited in `src/lib/projects.ts`.
