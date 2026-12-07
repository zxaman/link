# Aman Kumar — Link Hub

A personal link-in-bio page built as a creative scrapbook poster instead of a
Linktree clone: a big circular portrait, floating polaroids, a marquee ribbon and
a hand-tilted grid of social cards — with a quiet projects section underneath.

Built with **Angular 22** (standalone components, signals, zoneless), **TypeScript**,
**SCSS**, Lucide UI icons and official brand marks. No backend, no tracking,
no runtime dependencies beyond the bundle.

---

## Quick start

```bash
npm install
npm start        # http://localhost:4200
npm run build    # production build → dist/linkhub/browser
npm test         # vitest + jsdom
```

The production build is a fully static bundle: deploy `dist/linkhub/browser`
anywhere (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3…). If the site is
served from a sub-path, set the deploy directory in `src/index.html`'s `<base href>`
and in `angular.json` (`--base-href`).

---

## Where to edit things

Everything personal lives in four data files — no component surgery needed.

| What | File |
| --- | --- |
| Name, handle, bio, badge, availability, email, portrait | `src/app/data/profile.ts` |
| Social cards (Instagram, LinkedIn, GitHub, Discord, Email, X) | `src/app/data/social-links.ts` |
| The “Things I’ve built 🚀” cards | `src/app/data/projects.ts` |
| Floating polaroids, their captions, rotation and position | `src/app/data/decorations.ts` |
| Colours, type scale, spacing, dark palette | `src/styles.scss` (`:root` tokens) |

### Social links

```ts
{
  id: 'x',
  platform: 'x',
  label: 'X',
  handle: '@AMANKUM73320481',
  description: 'Mostly here to read. I post rarely.',
  url: 'https://x.com/AMANKUM73320481', // ← paste it and the card goes live
  accent: 'lime',
  kind: 'Social',
  status: 'rarely active', // optional chip beside the label
}
```

- `status: 'rarely active'` adds a small chip next to the platform label — used on
  the X card, where visitors are nudged towards Instagram or email instead.
- `url: null` (or an empty string) still renders a dashed **“coming soon”** card
  instead of a dead link, for any platform you add before it exists.
- `featured: true` gives a card the larger feature treatment (bigger icon, label and padding).
- Email cards get an extra **copy address** button automatically.
- External links always open in a new tab with `rel="noopener noreferrer"`;
  email uses `mailto:`.

### Projects

Four real projects, each linking to its repository:

| Project | Repository |
| --- | --- |
| RepoLens | `github.com/zxaman/RepoLens` |
| Dead End | `github.com/zxaman/angular-based-game` |
| Image → 3D Studio | `github.com/zxaman/3d-model` |
| AutoCall & AutoMail | `github.com/zxaman/automail-autocaller` |

Taglines are intentionally **20 characters or fewer** so they read as poster
captions beside the thumbnail. AutoCall & AutoMail carries a `status: 'in development'`
sticker — it is public and linked, just unfinished.

`repoUrl` / `demoUrl` / `image` are all optional. A missing URL is never
rendered, so a project can appear before its demo exists. Without an image the
card shows a designed lime-to-orange fallback with the project initials.

### Images

Put your own files in `public/images/` and point the data files at them.

| File | Used for |
| --- | --- |
| `images/aman-profile.jpg` | the big circular portrait |
| `images/deco-campus.jpg` | floating polaroid (left, first in the collage) |
| `images/deco-sidequests.jpg` | floating polaroid (right, landscape) |
| `images/deco-street.jpg` | floating polaroid (bottom left) |
| `images/project-repolens.jpg` | RepoLens thumbnail |
| `images/project-deadend.jpg` | Dead End thumbnail |
| `images/project-image3d.jpg` | Image → 3D Studio thumbnail |
| `images/project-autocall.jpg` | AutoCall & AutoMail thumbnail |

> **Note:** the portrait and all three decorative polaroids are real photos.
> The four project thumbnails are still AI-generated stand-ins — swap in your
> own images before sharing the URL. Polaroids display the complete photo at
> its natural shape, so a portrait shot gives a tall print and a landscape one
> a wide print; the mobile wall bottom-aligns the captions to keep the row
> tidy.

---

## What’s inside

**Profile hero** — circular portrait with a rotating dashed orbit, “hi! 👋” and
availability stickers, a handwritten “that’s me →” annotation, name in a poster
display face with an outlined second half, and the exact bio you provided.

**Social section (the main event)** — a three-column poster grid (two columns on
tablets, one on phones), with Instagram carrying the larger feature treatment.
Each card has its own accent colour, a hover sweep, a numbered index and an
“open profile ↗” cue; Discord uses a violet accent, X carries a “rarely active”
chip, and all external links open in a new tab.

**Projects** — a taped-up board panel with sample cards, technology tags, optional
repo/demo links and staggered scroll reveals.

**Details worth noticing**

- Accent colour per platform (pink / cobalt / violet / ink / orange / lime).
- Copy email (hero **and** the email card) with an animated “Email copied!” toast,
  including a fallback for browsers without the Clipboard API.
- Light/dark toggle persisted in `localStorage`, seeded from the system preference
  by an inline script so there is no flash of the wrong theme.
- Entrance animations, floating polaroids, a looping ribbon marquee.
- `prefers-reduced-motion` turns all of that off.
- Keyboard-friendly: skip link, visible focus rings, real buttons, `aria-live`
  toast, labelled landmarks, section anchors.
- Sticky masthead with a blurred paper backdrop.
- Footer: “Made with ❤️ by Aman Kumar” + copyright year computed at runtime.

---

## Architecture

```
src/
├─ app/
│  ├─ app.ts / app.html / app.scss        shell + ribbon marquee
│  ├─ app.spec.ts                         9 behaviour tests
│  ├─ core/
│  │  ├─ clipboard.service.ts             copy + fallback + toast
│  │  ├─ reveal.directive.ts              IntersectionObserver reveals
│  │  ├─ theme.service.ts                 light/dark, persisted
│  │  └─ toast.service.ts                 single-slot accessible toast
│  ├─ data/                               profile · social-links · projects · decorations
│  └─ components/
│     ├─ site-header/                     masthead, nav, theme toggle
│     ├─ profile-header/                  portrait poster hero
│     ├─ decorative-gallery/              floating polaroid collage
│     ├─ social-links/                    grid + SocialCardComponent
│     ├─ project-section/                 board + ProjectCardComponent
│     ├─ footer/
│     └─ ui/                              icon · brand-icon · doodle · toast
└─ styles.scss                            tokens, base, paper grain, primitives
```

All components are standalone and `OnPush`; state is signal-based.

### Fonts & icons

Self-hosted via `@fontsource` (no Google Fonts request at runtime):

- **Anton** — poster display
- **Space Grotesk** — UI/body
- **Caveat** — handwritten annotations

Icons: [Lucide](https://lucide.dev) for UI glyphs, [Simple Icons](https://simpleicons.org)
paths for Instagram/GitHub/X, and the official LinkedIn glyph inline (LinkedIn is
not in Simple Icons). Only the icons this page uses are bundled.

---

## Accessibility & performance notes

- Semantic landmarks (`header`, `main`, `nav`, `footer`), one `h1`, labelled sections.
- Decorative imagery is `aria-hidden`; the portrait has a real alt.
- Colour pairs were checked for AA contrast on cream and charcoal.
- No layout shift: the portrait declares its intrinsic size; fonts use `swap`.
- Production build: ~59 kB transferred for the initial JS + CSS, fonts and images
  are cached separately and loaded lazily below the fold.
