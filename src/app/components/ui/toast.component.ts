import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../core/toast.service';
import { IconComponent } from './icon.component';

/**
 * Single-slot toast, pinned above the footer. Always in the DOM so screen
 * readers get a stable live region instead of a node that appears and vanishes.
 */
@Component({
  selector: 'app-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="toast-host" role="status" aria-live="polite" aria-atomic="true">
      @if (toast.message(); as message) {
        <div class="toast">
          <span class="toast__icon"><app-icon name="check" /></span>
          <span class="toast__text">{{ message }}</span>
        </div>
      }
    </div>
  `,
  styleUrl: './toast.component.scss',
})
export class ToastComponent {
  protected readonly toast = inject(ToastService);
}
