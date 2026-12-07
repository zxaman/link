import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import type { IconNode } from 'lucide';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Coffee,
  Copy,
  ExternalLink,
  Heart,
  Mail,
  Moon,
  Rocket,
  Send,
  Sparkles,
  Star,
  Sun,
} from 'lucide';

export type IconName =
  | 'arrow-down'
  | 'arrow-up'
  | 'arrow-up-right'
  | 'check'
  | 'coffee'
  | 'copy'
  | 'external-link'
  | 'heart'
  | 'mail'
  | 'moon'
  | 'rocket'
  | 'send'
  | 'sparkles'
  | 'star'
  | 'sun';

/** Only the Lucide icons this page actually uses — nothing else is bundled. */
const ICONS = {
  'arrow-down': ArrowDown,
  'arrow-up': ArrowUp,
  'arrow-up-right': ArrowUpRight,
  check: Check,
  coffee: Coffee,
  copy: Copy,
  'external-link': ExternalLink,
  heart: Heart,
  mail: Mail,
  moon: Moon,
  rocket: Rocket,
  send: Send,
  sparkles: Sparkles,
  star: Star,
  sun: Sun,
} satisfies Record<IconName, IconNode>;

function serialize(node: IconNode): string {
  return node
    .map(([tag, attributes]) => {
      const attrs = Object.entries(attributes)
        .map(([key, value]) => `${key}="${String(value)}"`)
        .join(' ');
      return `<${tag} ${attrs} />`;
    })
    .join('');
}

/**
 * Renders a Lucide glyph. The markup is generated from a local, static icon
 * map (never user input), so bypassing the HTML sanitizer here is safe.
 * Size follows the surrounding font-size: `font-size: 1.25rem` → 1.25rem icon.
 */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="icon" aria-hidden="true" [innerHTML]="markup()"></span>`,
})
export class IconComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly name = input.required<IconName>();

  protected readonly markup = computed<SafeHtml>(() => {
    const paths = serialize(ICONS[this.name()]);
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" ` +
      `stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ` +
      `focusable="false" aria-hidden="true">${paths}</svg>`;

    return this.sanitizer.bypassSecurityTrustHtml(svg);
  });
}
