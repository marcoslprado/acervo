export type MediaType = 'book' | 'movie' | 'series';

export type MediaStatus = 'wishlist' | 'in-progress' | 'completed';

export interface MediaItem {
  id: number;
  type: MediaType;
  title: string;
  creator: string;
  year: number;
  status: MediaStatus;
  rating?: number;
  favorite: boolean;
  review?: string;
}

export const MEDIA_TYPE_LABELS: Record<MediaType, string> = {
  book: 'Livro',
  movie: 'Filme',
  series: 'Série',
};

export const MEDIA_STATUS_LABELS: Record<MediaStatus, string> = {
  wishlist: 'Quero ver/ler',
  'in-progress': 'Em andamento',
  completed: 'Concluído',
};
