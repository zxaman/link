import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DECORATIONS, Decoration } from '../../data/decorations';

/**
 * The scrapbook collage: tilted polaroids floating around the portrait.
 * Positions come from `data/decorations.ts`; on small screens the polaroids
 * drop below the hero as a compact strip instead of overlapping the content.
 */
@Component({
  selector: 'app-decorative-gallery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './decorative-gallery.component.html',
  styleUrl: './decorative-gallery.component.scss',
})
export class DecorativeGalleryComponent {
  protected readonly decorations = DECORATIONS;

  protected rotate(decoration: Decoration): string {
    return `rotate(${decoration.rotate}deg)`;
  }
}
