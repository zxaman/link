/**
 * ---------------------------------------------------------------------------
 * DECORATIONS CONFIG — the scrapbook collage around the profile photo.
 * ---------------------------------------------------------------------------
 * Each entry is a polaroid placed absolutely on desktop. `position` uses
 * percentages of the hero box, so the collage follows the layout fluidly.
 * `width` is the photo width in px (it scales down automatically).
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
    id: 'coffee',
    src: 'images/deco-coffee.jpg',
    alt: '',
    caption: 'fuel for the internet',
    rotate: -7,
    width: 196,
    position: { top: '4%', left: '1%' },
    zIndex: 1,
    mobileInline: true,
    floatDelay: 0,
  },
  {
    id: 'camera',
    src: 'images/deco-camera.jpg',
    alt: '',
    caption: 'side quests',
    rotate: 8,
    width: 210,
    position: { top: '26%', right: '0%' },
    zIndex: 1,
    floatDelay: 1.4,
  },
  {
    id: 'street',
    src: 'images/deco-street.jpg',
    alt: '',
    caption: 'somewhere in between',
    rotate: 5,
    width: 178,
    position: { bottom: '6%', left: '4%' },
    zIndex: 1,
    mobileInline: true,
    floatDelay: 2.6,
  },
];
