import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Acervo } from '../../../core/services/acervo';
import { ItemList } from './item-list';

describe('ItemList', () => {
  async function setup() {
    await TestBed.configureTestingModule({
      imports: [ItemList],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(ItemList);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const acervo = TestBed.inject(Acervo);

    const cards = () => el.querySelectorAll('app-item-card').length;
    async function clickDeleteOnFirstCard() {
      (el.querySelector('.action.danger') as HTMLButtonElement).click();
      await fixture.whenStable();
    }
    return { acervo, cards, clickDeleteOnFirstCard };
  }

  afterEach(() => vi.restoreAllMocks());

  it('exclui o item quando o usuário confirma', async () => {
    const { acervo, cards, clickDeleteOnFirstCard } = await setup();
    vi.spyOn(globalThis, 'confirm').mockReturnValue(true);
    const before = cards();

    await clickDeleteOnFirstCard();

    expect(cards()).toBe(before - 1);
    expect(acervo.getById(1)).toBeUndefined(); // o primeiro da coleção é "Duna" (id 1)
  });

  it('mantém o item quando o usuário cancela', async () => {
    const { acervo, cards, clickDeleteOnFirstCard } = await setup();
    vi.spyOn(globalThis, 'confirm').mockReturnValue(false);
    const before = cards();

    await clickDeleteOnFirstCard();

    expect(cards()).toBe(before);
    expect(acervo.getById(1)).toBeDefined();
  });
});
