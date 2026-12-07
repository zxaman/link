/**
 * ---------------------------------------------------------------------------
 * SOCIAL LINKS CONFIG — the main attraction of the page.
 * ---------------------------------------------------------------------------
 * To add a platform, append an object to the array below. If `url` is `null`
 * or empty the card renders as a friendly "coming soon" placeholder instead of
 * a dead link. Add `featured: true` to give a card the wide poster slot.
 */
export type SocialPlatform = 'instagram' | 'linkedin' | 'github' | 'x' | 'email';

export type AccentKey = 'orange' | 'blue' | 'lime' | 'pink' | 'ink';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  /** Platform name shown in the card. */
  label: string;
  /** Your username, handle or email address on that platform. */
  handle: string;
  description: string;
  /** Full URL (or `mailto:` for email). `null` → coming soon placeholder. */
  url: string | null;
  accent: AccentKey;
  /** Wide card in the poster grid. */
  featured?: boolean;
  /** Small handwritten annotation printed on the card. */
  note?: string;
  /** Tiny label in the card corner. */
  kind: string;
}

export const EMAIL = 'amankumardk1@gmail.com';

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'instagram',
    platform: 'instagram',
    label: 'Instagram',
    handle: '@_.amankumar909',
    description: 'Daily life, reels and the random in-between moments.',
    url: 'https://www.instagram.com/_.amankumar909/',
    accent: 'pink',
    featured: true,
    kind: 'Social',
    note: 'most active here',
  },
  {
    id: 'linkedin',
    platform: 'linkedin',
    label: 'LinkedIn',
    handle: 'Aman Kumar',
    description: 'The professional corner — work, learning and updates.',
    url: 'https://www.linkedin.com/in/aman-kumar-045a3a272/',
    accent: 'blue',
    kind: 'Work',
  },
  {
    id: 'github',
    platform: 'github',
    label: 'GitHub',
    handle: '@zxaman',
    description: 'Code, experiments and the occasional side quest.',
    url: 'https://github.com/zxaman',
    accent: 'ink',
    kind: 'Code',
  },
  {
    id: 'email',
    platform: 'email',
    label: 'Email',
    handle: EMAIL,
    description: 'For collabs, questions or just a simple hello.',
    url: `mailto:${EMAIL}`,
    accent: 'orange',
    kind: 'Direct',
  },
  {
    id: 'x',
    platform: 'x',
    label: 'X',
    handle: '@_.amankumar909', // TODO: update the handle once the profile is live.
    description: 'Thoughts in 280 characters. The link lands here soon.',
    // TODO: paste your X profile URL here, e.g. 'https://x.com/your_handle'
    // The card automatically switches from "coming soon" to a real link.
    url: null,
    accent: 'lime',
    kind: 'Social',
    note: 'link dropping soon',
  },
];
