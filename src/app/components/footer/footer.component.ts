import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject } from '@angular/core';
import { PROFILE } from '../../data/profile';
import { IconComponent } from '../ui/icon.component';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();

  /**
   * A plain `#page-top` anchor fights the sticky masthead on some mobile
   * browsers, so scroll explicitly and then hand focus back to the wordmark.
   * The href stays in place as a no-JS fallback.
   */
  protected backToTop(event: Event): void {
    if (!this.isBrowser) {
      return;
    }

    event.preventDefault();

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    this.document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
  }
}
