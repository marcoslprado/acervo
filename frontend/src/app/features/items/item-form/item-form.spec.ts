import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Acervo } from '../../../core/services/acervo';
import { ItemForm } from './item-form';

describe('ItemForm', () => {
  /** `id` simula o parâmetro de rota :id (modo edição). */
  async function setup(id?: string) {
    await TestBed.configureTestingModule({
      imports: [ItemForm],
      providers: [provideRouter([])],
    }).compileComponents();

    // O spy precisa existir antes do primeiro ciclo de detecção: é nele que o ngOnInit roda.
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    const acervo = TestBed.inject(Acervo);

    const fixture = TestBed.createComponent(ItemForm);
    if (id !== undefined) fixture.componentRef.setInput('id', id);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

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

  describe('modo edição', () => {
    it('carrega os dados do item no formulário', async () => {
      const { el } = await setup('1'); // item 1: Duna

      expect(el.querySelector('h2')?.textContent).toContain('Editar item');
      expect((el.querySelector('[formControlName="title"]') as HTMLInputElement).value).toBe('Duna');
      expect((el.querySelector('[formControlName="creator"]') as HTMLInputElement).value).toBe('Frank Herbert');
    });

    it('atualiza o item existente em vez de criar outro', async () => {
      const { acervo, navigate, fill, submit } = await setup('1');
      const before = acervo.items().length;

      fill('[formControlName="title"]', 'Duna (edição revisada)');
      await submit();

      expect(acervo.items().length).toBe(before);
      expect(acervo.getById(1)!.title).toBe('Duna (edição revisada)');
      expect(acervo.getById(1)!.creator).toBe('Frank Herbert');
      expect(navigate).toHaveBeenCalledWith('/colecao');
    });

    it('limpa a nota ao mudar o status para algo diferente de "concluído"', async () => {
      const { acervo, fill, submit, fixture } = await setup('1');

      fill('[formControlName="status"]', 'in-progress');
      await fixture.whenStable();
      await submit();

      expect(acervo.getById(1)!.status).toBe('in-progress');
      expect(acervo.getById(1)!.rating).toBeUndefined();
    });

    it('volta para a coleção quando o id não existe', async () => {
      const { navigate } = await setup('999');

      expect(navigate).toHaveBeenCalledWith('/colecao');
    });
  });
});
