import { Component, computed, inject, input } from '@angular/core';
import { MediaItem } from '../../../core/models/media-item';
import { Acervo } from '../../../core/services/acervo';
import { ItemCard } from '../item-card/item-card';

/** Qual recorte do acervo a página mostra. Vem da rota (veja app.routes.ts). */
export type ListView = 'completed' | 'inProgress' | 'wishlist' | 'favorites';

@Component({
  imports: [ItemCard],
  selector: 'app-item-list',
  styleUrl: './item-list.css',
  templateUrl: './item-list.html',
})
export class ItemList {
  // inject() é a injeção de dependência do Angular: pede uma instância do serviço.
  private readonly acervo = inject(Acervo);

  readonly view = input<ListView>('completed');

  protected readonly title = computed(
    () =>
      ({
        completed: 'Minha coleção',
        inProgress: 'Em andamento',
        wishlist: 'Quero ver/ler',
        favorites: 'Favoritos',
      })[this.view()],
  );

  protected readonly items = computed(() => this.acervo[this.view()]());

  protected toggleFavorite(id: number): void {
    this.acervo.toggleFavorite(id);
  }

  protected delete(item: MediaItem): void {
    if (confirm(`Excluir "${item.title}"? Esta ação não pode ser desfeita.`)) {
      this.acervo.remove(item.id);
    }
  }
}
