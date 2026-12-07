/**
 * ---------------------------------------------------------------------------
 * PROJECTS CONFIG — the secondary "Things I've Built 🚀" section.
 * ---------------------------------------------------------------------------
 * The three entries below are editable sample data, marked with
 * `isSample: true` so they render a small "sample" sticker. Replace them with
 * your real projects (or add more) and delete the flag.
 *
 * `repoUrl` and `demoUrl` are optional: when a URL is `null`, empty or missing,
 * the matching button is not rendered at all — no broken links, ever.
 *
 * Example of a fully filled entry:
 *
 *   {
 *     id: 'my-project',
 *     name: 'My Project',
 *     description: 'One line about what it does and why it exists.',
 *     tags: ['Angular', 'TypeScript'],
 *     image: 'images/project-my-project.jpg', // or null for a designed fallback
 *     imageAlt: 'Screenshot of My Project',
 *     repoUrl: 'https://github.com/zxaman/my-project',
 *     demoUrl: 'https://my-project.example.com',
 *   }
 */
export interface Project {
  id: string;
  name: string;
  description: string;
  tags: readonly string[];
  /** Path inside `public/images/` — optional, a designed fallback is shown otherwise. */
  image?: string | null;
  imageAlt?: string;
  repoUrl?: string | null;
  demoUrl?: string | null;
  year?: string;
  /** Marks placeholder content so it is obvious what still needs editing. */
  isSample?: boolean;
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'focusflow',
    name: 'FocusFlow',
    description:
      'A calm pomodoro timer with ambient soundscapes and a daily streak — built to make deep work feel less like a chore.',
    tags: ['Angular', 'TypeScript', 'SCSS'],
    image: 'images/project-focusflow.jpg',
    imageAlt: 'A minimal focus timer interface on a laptop screen',
    repoUrl: null, // TODO: add your repository URL
    demoUrl: null, // TODO: add your live demo URL
    year: '2025',
    isSample: true,
  },
  {
    id: 'palette-party',
    name: 'Palette Party',
    description:
      'A playful colour palette generator that turns any photo into a shareable set of swatches. Built while learning about colour spaces.',
    tags: ['TypeScript', 'Canvas', 'Design'],
    image: 'images/project-palette.jpg',
    imageAlt: 'Fanned out colour swatch cards on a cream desk',
    repoUrl: null, // TODO: add your repository URL
    demoUrl: null, // TODO: add your live demo URL
    year: '2025',
    isSample: true,
  },
  {
    id: 'shelf',
    name: 'Shelf',
    description:
      'A tiny, opinionated reading tracker. Log a book in two taps, get a clean year-in-review poster at the end of it.',
    tags: ['Angular', 'RxJS', 'PWA'],
    image: 'images/project-shelf.jpg',
    imageAlt: 'A code editor window on a cosy desk',
    repoUrl: null, // TODO: add your repository URL
    demoUrl: null, // TODO: add your live demo URL
    year: '2026',
    isSample: true,
  },
];
