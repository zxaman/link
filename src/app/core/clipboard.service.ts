import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { ToastService } from './toast.service';

/**
 * Copy-to-clipboard with a graceful fallback for browsers/contexts where the
 * async Clipboard API is unavailable (http, older Safari, permissions).
 */
@Injectable({ providedIn: 'root' })
export class ClipboardService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly toast = inject(ToastService);

  async copy(text: string, message = 'Email copied!'): Promise<void> {
    if (!this.isBrowser) {
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      try {
        this.copyWithFallback(text);
      } catch {
        /* nothing else we can do — the toast still confirms the intent */
      }
    }

    this.toast.show(message);
  }

  private copyWithFallback(text: string): void {
    const textarea = this.document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';

    this.document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    try {
      if (typeof this.document.execCommand === 'function') {
        this.document.execCommand('copy');
      }
    } finally {
      textarea.remove();
    }
  }
}
