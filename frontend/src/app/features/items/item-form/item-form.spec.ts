import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Acervo } from '../../../core/services/acervo';
import { ItemForm } from './item-form';

describe('ItemForm', () => {
  async function setup() {
    await TestBed.configureTestingModule({
      imports: [ItemForm],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(ItemForm);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const acervo = TestBed.inject(Acervo);
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    function fill(selector: string, value: string) {
      const input = el.querySelector(selector) as HTMLInputElement;
      input.value = value;
      input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input'));
    }
    async function submit() {
      el.querySelector('form')!.dispatchEvent(new Event('submit'));
      await fixture.whenStable();
    }
    return { el, acervo, navigate, fill, submit, fixture };
  }

  it('não salva e mostra erros quando o formulário é inválido', async () => {
    const { el, acervo, navigate, submit } = await setup();
    const before = acervo.items().length;

    await submit();

    expect(acervo.items().length).toBe(before);
    expect(navigate).not.toHaveBeenCalled();
    expect(el.querySelectorAll('.error').length).toBeGreaterThan(0);
  });

  it('salva um item válido e navega para a coleção', async () => {
    const { acervo, navigate, fill, submit } = await setup();
    const before = acervo.items().length;

    fill('[formControlName="title"]', '  Neuromancer  ');
    fill('[formControlName="creator"]', 'William Gibson');
    await submit();

    expect(acervo.items().length).toBe(before + 1);
    const saved = acervo.items().at(-1)!;
    expect(saved.title).toBe('Neuromancer');
    expect(saved.rating).toBe(5);
    expect(navigate).toHaveBeenCalledWith('/colecao');
  });

  it('esconde a nota e não a salva quando o status não é "concluído"', async () => {
    const { el, acervo, navigate, fill, submit, fixture } = await setup();

    fill('[formControlName="status"]', 'wishlist');
    await fixture.whenStable();
    expect(el.querySelector('[formControlName="rating"]')).toBeNull();

    fill('[formControlName="title"]', 'Severance 2');
    fill('[formControlName="creator"]', 'Dan Erickson');
    await submit();

    expect(acervo.items().at(-1)!.rating).toBeUndefined();
    expect(navigate).toHaveBeenCalledWith('/quero-ver');
  });
});
