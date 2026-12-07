import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Project } from '../../data/projects';
import { BrandIconComponent } from '../ui/brand-icon.component';
import { IconComponent } from '../ui/icon.component';

/**
 * A single project card. Repository/demo links are only rendered when a URL
 * actually exists — a missing link never becomes a broken one.
 */
@Component({
  selector: 'app-project-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrandIconComponent, IconComponent],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();

  protected readonly initials = computed(() =>
    this.project()
      .name.split(/\s+/)
      .map((word) => word.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase(),
  );

  protected readonly hasLinks = computed(
    () => !!this.project().repoUrl?.trim() || !!this.project().demoUrl?.trim(),
  );
}
