import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'colecao' },
  // loadComponent = lazy loading: o código da página só é baixado quando a rota é aberta.
  // `data.view` chega ao componente como input `view` (withComponentInputBinding).
  // Assim a mesma página serve às quatro rotas, mudando só o recorte exibido.
  {
    path: 'colecao',
    loadComponent: () => import('./features/items/item-list/item-list').then((m) => m.ItemList),
    data: { view: 'completed' },
    title: 'Minha coleção · Acervo',
  },
  {
    path: 'em-andamento',
    loadComponent: () => import('./features/items/item-list/item-list').then((m) => m.ItemList),
    data: { view: 'inProgress' },
    title: 'Em andamento · Acervo',
  },
  {
    path: 'quero-ver',
    loadComponent: () => import('./features/items/item-list/item-list').then((m) => m.ItemList),
    data: { view: 'wishlist' },
    title: 'Quero ver/ler · Acervo',
  },
  {
    path: 'favoritos',
    loadComponent: () => import('./features/items/item-list/item-list').then((m) => m.ItemList),
    data: { view: 'favorites' },
    title: 'Favoritos · Acervo',
  },
  {
    path: 'novo',
    loadComponent: () => import('./features/items/item-form/item-form').then((m) => m.ItemForm),
    title: 'Novo item · Acervo',
  },
  {
    // `:id` é um parâmetro de rota; com withComponentInputBinding chega ao componente como input `id`.
    path: 'item/:id/editar',
    loadComponent: () => import('./features/items/item-form/item-form').then((m) => m.ItemForm),
    title: 'Editar item · Acervo',
  },
  { path: '**', redirectTo: 'colecao' },
];
