import { TestBed } from '@angular/core/testing';
import { Acervo } from './acervo';

describe('Acervo', () => {
  let acervo: Acervo;

  beforeEach(() => {
    acervo = TestBed.inject(Acervo);
  });

  it('adiciona um item com id novo e único', () => {
    const maxId = Math.max(...acervo.items().map((i) => i.id));

    const item = acervo.add({ type: 'book', title: 'X', creator: 'Y', year: 2000, status: 'wishlist', favorite: false });

    expect(item.id).toBe(maxId + 1);
    expect(acervo.getById(item.id)).toEqual(item);
  });

  it('atualiza só o item indicado', () => {
    const other = acervo.getById(2);

    acervo.update(1, { ...acervo.getById(1)!, title: 'Novo título' });

    expect(acervo.getById(1)!.title).toBe('Novo título');
    expect(acervo.getById(2)).toBe(other);
  });

  it('remove o item e ele sai dos recortes derivados', () => {
    expect(acervo.favorites().some((i) => i.id === 1)).toBe(true);

    acervo.remove(1);

    expect(acervo.getById(1)).toBeUndefined();
    expect(acervo.favorites().some((i) => i.id === 1)).toBe(false);
  });

  it('separa os itens por status', () => {
    expect(acervo.inProgress().every((i) => i.status === 'in-progress')).toBe(true);
    expect(acervo.wishlist().every((i) => i.status === 'wishlist')).toBe(true);
  });
});
