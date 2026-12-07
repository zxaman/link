import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { SOCIAL_LINKS } from '../../data/social-links';
import { DoodleComponent } from '../ui/doodle.component';
import { SocialCardComponent } from './social-card.component';

/** The main event: every platform, laid out as an asymmetric poster grid. */
@Component({
  selector: 'app-social-links',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SocialCardComponent, RevealDirective, DoodleComponent],
  templateUrl: './social-links.component.html',
  styleUrl: './social-links.component.scss',
})
export class SocialLinksComponent {
  protected readonly links = SOCIAL_LINKS;
  protected readonly liveCount = this.links.filter((link) => !!link.url?.trim()).length;
}
