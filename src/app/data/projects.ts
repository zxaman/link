/**
 * ---------------------------------------------------------------------------
 * PROJECTS CONFIG — the secondary "Things I've Built 🚀" section.
 * ---------------------------------------------------------------------------
 * Real projects now: every card links straight to an existing repository.
 *
 * Taglines are deliberately kept to 20 characters or fewer — they read as
 * poster captions next to the thumbnail rather than paragraphs.
 *
 * `repoUrl`, `demoUrl` and `image` are optional. When a URL is `null`, empty or
 * missing the matching button is not rendered at all, so a half-finished
 * project never shows a broken link. `status` adds a small sticker on the
 * thumbnail (e.g. 'in development').
 *
 * Example of a fully filled entry:
 *
 *   {
 *     id: 'my-project',
 *     name: 'My Project',
 *     description: 'Short tagline',       // ≤ 20 characters
 *     tags: ['Angular', 'TypeScript'],
 *     image: 'images/project-my-project.jpg', // or null for a designed fallback
 *     imageAlt: 'Screenshot of My Project',
 *     repoUrl: 'https://github.com/zxaman/my-project',
 *     demoUrl: 'https://my-project.example.com',
 *     status: 'in development',
 *   }
 */
export interface Project {
  id: string;
  name: string;
  /** Poster tagline — 20 characters max. */
  description: string;
  tags: readonly string[];
  /** Path inside `public/images/` — optional, a designed fallback is shown otherwise. */
  image?: string | null;
  imageAlt?: string;
  repoUrl?: string | null;
  demoUrl?: string | null;
  /** Small sticker on the thumbnail, e.g. 'in development'. */
  status?: string;
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'repolens',
    name: 'RepoLens',
    description: 'Understand your code',
    tags: ['Electron', 'Angular', 'TypeScript'],
    image: 'images/project-repolens.jpg',
    imageAlt: 'A dependency graph of a codebase on a laptop screen',
    repoUrl: 'https://github.com/zxaman/RepoLens',
  },
  {
    id: 'dead-end',
    name: 'Dead End',
    description: 'Zombie survival FPS',
    tags: ['Angular', 'Three.js', 'TypeScript'],
    image: 'images/project-deadend.jpg',
    imageAlt: 'A low-poly coastal survival arena at dusk',
    repoUrl: 'https://github.com/zxaman/angular-based-game',
  },
  {
    id: 'image-to-3d',
    name: 'Image → 3D Studio',
    description: 'Turn images into 3D',
    tags: ['Angular 22', 'Three.js', 'TypeScript'],
    image: 'images/project-image3d.jpg',
    imageAlt: 'A photograph turning into a wireframe 3D model',
    repoUrl: 'https://github.com/zxaman/3d-model',
  },
  {
    id: 'autocall-automail',
    name: 'AutoCall & AutoMail',
    description: 'Call & email hub',
    tags: ['Angular', 'TypeScript', 'Docker'],
    image: 'images/project-autocall.jpg',
    imageAlt: 'A paper-cut illustration of calls, contacts and email',
    repoUrl: 'https://github.com/zxaman/automail-autocaller',
    // Still being built, but the repository is public and worth a look.
    status: 'in development',
  },
];
