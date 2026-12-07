import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FooterComponent } from './components/footer/footer.component';
import { ProfileHeaderComponent } from './components/profile-header/profile-header.component';
import { ProjectSectionComponent } from './components/project-section/project-section.component';
import { SiteHeaderComponent } from './components/site-header/site-header.component';
import { SocialLinksComponent } from './components/social-links/social-links.component';
import { ToastComponent } from './components/ui/toast.component';

const RIBBON_ITEMS = ['Say hello', 'All my links', 'Building things', 'Open to collabs'];

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SiteHeaderComponent,
    ProfileHeaderComponent,
    SocialLinksComponent,
    ProjectSectionComponent,
    FooterComponent,
    ToastComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  /** Rendered twice so the marquee loops at the exact halfway point. */
  protected readonly ribbonItems = [...RIBBON_ITEMS, ...RIBBON_ITEMS];
}
