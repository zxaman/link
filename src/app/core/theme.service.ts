import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'aman-link-theme';
const THEME_COLORS: Record<Theme, string> = { light: '#f7efe1', dark: '#14110e' };

/**
 * Light/dark theme with a persisted preference.
 *
 * The initial value is resolved by the inline script in `index.html` (so there
 * is no flash on first paint); this service reads it back, re-applies it to the
 * document and keeps storage + the meta theme-color in sync after that.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly current = signal<Theme>(this.readInitialTheme());

  readonly theme = this.current.asReadonly();
  readonly isDark = computed(() => this.current() === 'dark');

  constructor() {
    this.apply(this.current(), false);
  }

  toggle(): void {
    this.set(this.current() === 'dark' ? 'light' : 'dark');
  }

  set(theme: Theme): void {
    this.current.set(theme);
    this.apply(theme, true);
  }

  private apply(theme: Theme, persist: boolean): void {
    if (!this.isBrowser) {
      return;
    }

    this.document.documentElement.dataset['theme'] = theme;
    this.document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLORS[theme]);

    if (!persist) {
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage can be blocked in private mode — the theme still applies */
    }
  }

  private readInitialTheme(): Theme {
    if (!this.isBrowser) {
      return 'light';
    }

    const fromDocument = this.document.documentElement.dataset['theme'];
    if (fromDocument === 'dark' || fromDocument === 'light') {
      return fromDocument;
    }

    const prefersDark =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;

    return prefersDark ? 'dark' : 'light';
  }
}
