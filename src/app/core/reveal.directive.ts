import { Directive, ElementRef, inject, afterNextRender, OnDestroy } from '@angular/core';

/**
 * Adds `.is-in` to a `.reveal` element the first time it scrolls into view.
 * Purely presentational: the `.reveal` class lives in the template so the CSS
 * transition is ready before the observer fires.
 *
 * `prefers-reduced-motion` users (and browsers without IntersectionObserver)
 * get the content immediately.
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer: IntersectionObserver | null = null;

  constructor() {
    afterNextRender(() => {
      const element = this.host.nativeElement;

      const reduceMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (typeof IntersectionObserver === 'undefined' || reduceMotion) {
        element.classList.add('is-in');
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              this.observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );

      this.observer.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
