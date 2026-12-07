import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE } from '../../data/profile';
import { ThemeService } from '../../core/theme.service';
import { IconComponent } from '../ui/icon.component';

/** Slim poster masthead: wordmark, quick anchors and the theme switch. */
@Component({
  selector: 'app-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
})
export class SiteHeaderComponent {
  protected readonly profile = PROFILE;
  protected readonly theme = inject(ThemeService);
}
