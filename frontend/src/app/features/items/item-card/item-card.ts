import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MEDIA_STATUS_LABELS, MEDIA_TYPE_LABELS, MediaItem } from '../../../core/models/media-item';

@Component({
  imports: [RouterLink],
  selector: 'app-item-card',
  styleUrl: './item-card.css',
  templateUrl: './item-card.html',
})
export class ItemCard {
  readonly item = input.required<MediaItem>();
  readonly favoriteToggled = output<number>();
  readonly deleteRequested = output<MediaItem>();

  protected readonly typeLabels = MEDIA_TYPE_LABELS;
  protected readonly statusLabels = MEDIA_STATUS_LABELS;

  protected stars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
