/**
 * ---------------------------------------------------------------------------
 * DECORATIONS CONFIG — the scrapbook collage around the profile photo.
 * ---------------------------------------------------------------------------
 * Each entry is a polaroid placed absolutely on desktop. `position` uses
 * percentages of the hero box, so the collage follows the layout fluidly.
 * `width` is the photo width in px (it scales down automatically).
 *
 * Polaroids show the whole photo — there is no cropping, so each frame takes
 * the natural shape of its image. Keep `imageWidth` / `imageHeight` in sync
 * with the file to reserve the right space while it loads.
 *
 * `mobileInline: true` keeps the photo in the compact strip that replaces the
 * collage on small screens — safe, never covering the content.
 */
export interface Decoration {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** Rotation in degrees, keeps the scrapbook feel. */
  rotate: number;
  /** Desktop width in px. */
  width: number;
  /** Natural pixel size of the image file (prevents layout shift). */
  imageWidth: number;
  imageHeight: number;
  position: {
    top?: string;
    left?: string;
    right?: string;
    bottom?: string;
  };
  zIndex?: number;
  /** Include in the mobile photo strip. */
  mobileInline?: boolean;
  /** Float animation delay in seconds. */
  floatDelay?: number;
}

export const DECORATIONS: readonly Decoration[] = [
  {
    id: 'campus',
    src: 'images/deco-campus.jpg',
    alt: '',
    caption: 'campus days',
    rotate: -7,
    width: 196,
    imageWidth: 800,
    imageHeight: 1000,
    position: { top: '4%', left: '1%' },
    zIndex: 1,
    mobileInline: true,
    floatDelay: 0,
  },
  {
    id: 'sidequests',
    src: 'images/deco-sidequests.jpg',
    alt: '',
    caption: 'side quests',
    rotate: 8,
    width: 210,
    imageWidth: 999,
    imageHeight: 904,
    position: { top: '26%', right: '0%' },
    zIndex: 1,
    mobileInline: true,
    floatDelay: 1.4,
  },
  {
    id: 'street',
    src: 'images/deco-street.jpg',
    alt: '',
    caption: 'somewhere in between',
    rotate: 5,
    width: 178,
    imageWidth: 1024,
    imageHeight: 1024,
    position: { bottom: '6%', left: '4%' },
    zIndex: 1,
    mobileInline: true,
    floatDelay: 2.6,
  },
];
