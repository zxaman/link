import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ClipboardService } from '../../core/clipboard.service';
import { PROFILE } from '../../data/profile';
import { DecorativeGalleryComponent } from '../decorative-gallery/decorative-gallery.component';
import { DoodleComponent } from '../ui/doodle.component';
import { IconComponent } from '../ui/icon.component';

/** The poster hero: portrait, name, bio and the two primary actions. */
@Component({
  selector: 'app-profile-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecorativeGalleryComponent, DoodleComponent, IconComponent],
  templateUrl: './profile-header.component.html',
  styleUrl: './profile-header.component.scss',
})
export class ProfileHeaderComponent {
  protected readonly profile = PROFILE;

  private readonly clipboard = inject(ClipboardService);
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly copied = signal(false);

  protected copyEmail(): void {
    void this.clipboard.copy(this.profile.email, 'Email copied!');
    this.copied.set(true);

    if (this.copyTimer !== null) {
      clearTimeout(this.copyTimer);
    }

    this.copyTimer = setTimeout(() => this.copied.set(false), 2200);
  }
}
