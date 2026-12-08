import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../utils/merge-classes';
import { cardVariants, type CardVariants } from './card.variants';

@Component({
  selector: 'ucam-card',
  imports: [],
  template: `
    <div [class]="classes()">
      @if (titulo() || apoio()) {
        <div class="mb-4 flex flex-col gap-1.5">
          @if (titulo()) {
            <h3 class="text-lg font-semibold leading-none tracking-tight">{{ titulo() }}</h3>
          }
          @if (apoio()) {
            <p class="text-sm text-muted-foreground">{{ apoio() }}</p>
          }
        </div>
      }
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  readonly titulo = input<string>();
  readonly apoio = input<string>();
  readonly elevation = input<NonNullable<CardVariants['elevation']>>('default');
  readonly padding = input<NonNullable<CardVariants['padding']>>('default');
  readonly acionavel = input<boolean>(false);
  readonly class = input<ClassValue>('');

  protected readonly classes = computed(() =>
    mergeClasses(
      cardVariants({
        elevation: this.elevation(),
        padding: this.padding(),
        acionavel: this.acionavel(),
      }),
      this.class(),
    ),
  );
}
