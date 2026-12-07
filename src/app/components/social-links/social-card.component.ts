import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { ClipboardService } from '../../core/clipboard.service';
import { SocialLink } from '../../data/social-links';
import { BrandIconComponent, BrandName } from '../ui/brand-icon.component';
import { IconComponent } from '../ui/icon.component';

/**
 * One social platform card.
 *
 * - Real URLs render as an `<a>` that opens in a new tab (mailto for email).
 * - A `null` URL renders a friendly, non-clickable "coming soon" card.
 * - The email card gets an extra copy button, kept outside the anchor so the
 *   markup stays valid and keyboard order stays predictable.
 */
@Component({
  selector: 'app-social-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, BrandIconComponent, IconComponent],
  templateUrl: './social-card.component.html',
  styleUrl: './social-card.component.scss',
})
export class SocialCardComponent {
  private readonly clipboard = inject(ClipboardService);
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  readonly link = input.required<SocialLink>();
  readonly index = input(0);

  protected readonly copied = signal(false);

  protected readonly isEmail = computed(() => this.link().platform === 'email');
  protected readonly href = computed(() => this.link().url?.trim() ?? '');
  protected readonly isActive = computed(() => this.href().length > 0);
  protected readonly isExternal = computed(
    () => this.isActive() && !this.href().startsWith('mailto:'),
  );
  protected readonly brand = computed(() => this.link().platform as BrandName);
  protected readonly number = computed(() => String(this.index() + 1).padStart(2, '0'));

  protected readonly cardClasses = computed(() => {
    const link = this.link();
    return [
      'social-card',
      `social-card--${link.platform}`,
      `social-card--${link.accent}`,
      link.featured ? 'social-card--featured' : '',
      this.isActive() ? '' : 'social-card--placeholder',
    ]
      .filter(Boolean)
      .join(' ');
  });

  protected copyEmail(): void {
    void this.clipboard.copy(this.link().handle, 'Email copied!');
    this.copied.set(true);

    if (this.copyTimer !== null) {
      clearTimeout(this.copyTimer);
    }

    this.copyTimer = setTimeout(() => this.copied.set(false), 2200);
  }
}
