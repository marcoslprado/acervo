import { computed, Service, signal } from '@angular/core';
import { MediaItem } from '../models/media-item';

/**
 * Guarda o estado do acervo. Por enquanto os dados são fictícios e ficam em memória;
 * quando a API NestJS existir, só este serviço muda (os componentes não percebem).
 */
@Service()
export class Acervo {
  private readonly _items = signal<MediaItem[]>([
    { id: 1, type: 'book', title: 'Duna', creator: 'Frank Herbert', year: 1965, status: 'completed', rating: 5, favorite: true },
    { id: 2, type: 'movie', title: 'Interestelar', creator: 'Christopher Nolan', year: 2014, status: 'completed', rating: 5, favorite: true },
    { id: 3, type: 'series', title: 'Breaking Bad', creator: 'Vince Gilligan', year: 2008, status: 'completed', rating: 4, favorite: false },
    { id: 4, type: 'book', title: 'O Hobbit', creator: 'J. R. R. Tolkien', year: 1937, status: 'in-progress', favorite: false },
    { id: 5, type: 'movie', title: 'Blade Runner 2049', creator: 'Denis Villeneuve', year: 2017, status: 'wishlist', favorite: false },
    { id: 6, type: 'series', title: 'Severance', creator: 'Dan Erickson', year: 2022, status: 'wishlist', favorite: false },
  ]);

  /** Somente leitura para quem consome: mudanças passam pelos métodos deste serviço. */
  readonly items = this._items.asReadonly();

  readonly completed = computed(() => this._items().filter((i) => i.status === 'completed'));
  readonly inProgress = computed(() => this._items().filter((i) => i.status === 'in-progress'));
  readonly wishlist = computed(() => this._items().filter((i) => i.status === 'wishlist'));
  readonly favorites = computed(() => this._items().filter((i) => i.favorite));

  /** Cria um item novo. O id é gerado aqui; com a API, quem gera será o banco. */
  add(data: Omit<MediaItem, 'id'>): MediaItem {
    const id = Math.max(0, ...this._items().map((i) => i.id)) + 1;
    const item: MediaItem = { ...data, id };
    this._items.update((items) => [...items, item]);
    return item;
  }

  getById(id: number): MediaItem | undefined {
    return this._items().find((i) => i.id === id);
  }

  /** Substitui os dados do item, mantendo o id. Chaves com `undefined` limpam o campo (ex.: rating). */
  update(id: number, data: Omit<MediaItem, 'id'>): void {
    this._items.update((items) => items.map((item) => (item.id === id ? { ...item, ...data } : item)));
  }

  remove(id: number): void {
    this._items.update((items) => items.filter((item) => item.id !== id));
  }

  toggleFavorite(id: number): void {
    this._items.update((items) =>
      items.map((item) => (item.id === id ? { ...item, favorite: !item.favorite } : item)),
    );
  }
}
