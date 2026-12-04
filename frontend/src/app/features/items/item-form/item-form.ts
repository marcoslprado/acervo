import { Component, computed, inject, input, OnInit } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  MEDIA_STATUS_LABELS,
  MEDIA_TYPE_LABELS,
  MediaStatus,
  MediaType,
} from '../../../core/models/media-item';
import { Acervo } from '../../../core/services/acervo';

const ROUTE_BY_STATUS: Record<MediaStatus, string> = {
  completed: '/colecao',
  'in-progress': '/em-andamento',
  wishlist: '/quero-ver',
};

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-item-form',
  styleUrl: './item-form.css',
  templateUrl: './item-form.html',
})
export class ItemForm implements OnInit {
  /**
   * Parâmetro `:id` da rota de edição (chega como texto). Sem ele, o formulário cria um item novo.
   * Um único componente atende às duas rotas: /novo e /item/:id/editar.
   */
  readonly id = input<string>();
  protected readonly isEdit = computed(() => this.id() !== undefined);
  private editingId: number | null = null;

  private readonly fb = inject(FormBuilder);
  private readonly acervo = inject(Acervo);
  private readonly router = inject(Router);

  protected readonly types = Object.entries(MEDIA_TYPE_LABELS) as [MediaType, string][];
  protected readonly statuses = Object.entries(MEDIA_STATUS_LABELS) as [MediaStatus, string][];
  protected readonly ratings = [1, 2, 3, 4, 5];
  protected readonly maxYear = new Date().getFullYear() + 5;
  protected readonly form = this.fb.nonNullable.group({
    type: ['book' as MediaType, Validators.required],
    title: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    creator: ['', [Validators.required, Validators.maxLength(120)]],
    year: [new Date().getFullYear(), [Validators.required, Validators.min(1800), Validators.max(this.maxYear)]],
    status: ['completed' as MediaStatus, Validators.required],
    rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
    favorite: [false],
    review: ['', Validators.maxLength(1000)],
  });
  private readonly status = toSignal(this.form.controls.status.valueChanges, {
    initialValue: this.form.controls.status.value,
  });
  protected readonly showRating = computed(() => this.status() === 'completed');

  constructor() {
    this.form.controls.status.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((status) => this.updateRatingState(status));
    this.updateRatingState(this.form.controls.status.value);
  }

  ngOnInit(): void {
    const rawId = this.id();
    if (rawId === undefined) return;

    const item = this.acervo.getById(Number(rawId));
    if (!item) {
      this.router.navigateByUrl('/colecao');
      return;
    }

    this.editingId = item.id;
    this.form.patchValue({
      ...item,
      review: item.review ?? '',
      rating: item.rating ?? this.form.controls.rating.value,
    });
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { rating, title, creator, review, ...rest } = this.form.getRawValue();
    const data = {
      ...rest,
      title: title.trim(),
      creator: creator.trim(),
      review: review.trim() || undefined,
      rating: rest.status === 'completed' ? rating : undefined,
    };

    if (this.editingId === null) this.acervo.add(data);
    else this.acervo.update(this.editingId, data);

    this.router.navigateByUrl(ROUTE_BY_STATUS[data.status]);
  }

  protected error(name: 'title' | 'creator' | 'year'): string | null {
    const control = this.form.controls[name];
    if (!control.touched || !control.errors) return null;

    if (control.errors['required']) return 'Campo obrigatório.';
    if (control.errors['minlength']) return `Mínimo de ${control.errors['minlength'].requiredLength} caracteres.`;
    if (control.errors['maxlength']) return `Máximo de ${control.errors['maxlength'].requiredLength} caracteres.`;
    if (control.errors['min']) return `O ano deve ser ${control.errors['min'].min} ou maior.`;
    if (control.errors['max']) return `O ano deve ser ${control.errors['max'].max} ou menor.`;
    return 'Valor inválido.';
  }

  private updateRatingState(status: MediaStatus): void {
    const rating = this.form.controls.rating;
    if (status === 'completed') rating.enable({ emitEvent: false });
    else rating.disable({ emitEvent: false });
  }
}
