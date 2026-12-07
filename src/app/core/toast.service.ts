import { Injectable, signal } from '@angular/core';

/**
 * Tiny accessible toast queue. A single message at a time is plenty for this
 * page; `aria-live="polite"` on the host announces whatever lands here.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly current = signal<string | null>(null);
  private timer: ReturnType<typeof setTimeout> | null = null;

  readonly message = this.current.asReadonly();

  show(message: string, duration = 2600): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
    }

    this.current.set(message);
    this.timer = setTimeout(() => {
      this.current.set(null);
      this.timer = null;
    }, duration);
  }
}
