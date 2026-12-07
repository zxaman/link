import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type DoodleName = 'star' | 'sparkle' | 'arrow-curve' | 'squiggle' | 'smiley' | 'flower' | 'arrow-down';

/**
 * Hand-drawn SVG accents (stars, arrows, squiggles) used around the poster.
 * They inherit `currentColor` and are always purely decorative.
 */
@Component({
  selector: 'app-doodle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      @switch (name()) {
        @case ('star') {
          <path
            d="M24 3c2 11 8 17 19 21-11 4-17 10-19 21-2-11-8-17-19-21 11-4 17-10 19-21Z"
            fill="currentColor"
            stroke="none"
          />
        }
        @case ('sparkle') {
          <path d="M24 8v8M24 32v8M8 24h8M32 24h8" />
          <path d="M14 14l4 4M30 30l4 4M34 14l-4 4M18 30l-4 4" opacity="0.7" />
        }
        @case ('arrow-curve') {
          <path d="M4 40C8 20 22 8 40 8" />
          <path d="M30 5l11 3-4 10" />
        }
        @case ('squiggle') {
          <path d="M3 26c5-12 10-12 15 0s10 12 15 0 9-10 12-4" />
        }
        @case ('smiley') {
          <circle cx="24" cy="24" r="17" />
          <path d="M18 21v1M30 21v1" />
          <path d="M17 29c2.5 3 4.8 4.5 7 4.5s4.5-1.5 7-4.5" />
        }
        @case ('flower') {
          <circle cx="24" cy="24" r="4.5" fill="currentColor" stroke="none" />
          <path d="M24 19.5c0-7-3-9-5-8s-1 5 5 8Zm0 4.5c0 7-3 9-5 8s-1-5 5-8Zm0 0c7 0 9-3 8-5s-5-1-8 5Zm-4.5 0c-7 0-9-3-8-5s5-1 8 5Z" />
        }
        @case ('arrow-down') {
          <path d="M24 6v32" />
          <path d="M14 28l10 11 10-11" />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      width: 1em;
      height: 1em;
      line-height: 0;
    }

    svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
  `,
})
export class DoodleComponent {
  readonly name = input.required<DoodleName>();
}
