import { Component, input, output } from '@angular/core';
import { MEDIA_STATUS_LABELS, MEDIA_TYPE_LABELS, MediaItem } from '../../../core/models/media-item';

@Component({
  selector: 'app-item-card',
  styleUrl: './item-card.css',
  templateUrl: './item-card.html',
})
export class ItemCard {
  /** Entrada do componente (substitui o antigo @Input). Obrigatória. */
  readonly item = input.required<MediaItem>();
  /** Saída do componente (substitui o antigo @Output). */
  readonly favoriteToggled = output<number>();

  protected readonly typeLabels = MEDIA_TYPE_LABELS;
  protected readonly statusLabels = MEDIA_STATUS_LABELS;

  protected stars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
