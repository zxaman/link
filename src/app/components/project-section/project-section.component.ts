import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';
import { PROJECTS } from '../../data/projects';
import { ProjectCardComponent } from './project-card.component';

/** Secondary section: a taped-up board of things that have been built. */
@Component({
  selector: 'app-project-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProjectCardComponent, RevealDirective],
  templateUrl: './project-section.component.html',
  styleUrl: './project-section.component.scss',
})
export class ProjectSectionComponent {
  protected readonly projects = PROJECTS;
}
