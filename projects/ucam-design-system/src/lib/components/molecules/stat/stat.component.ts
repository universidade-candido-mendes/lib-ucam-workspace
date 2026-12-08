import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../utils/merge-classes';
import { statVariants, type StatVariants } from './stat.variants';

@Component({
  selector: 'ucam-stat',
  imports: [],
  template: `
    <div
      [class]="classes()"
      role="group"
      [attr.aria-label]="label() + ': ' + value()"
    >
      <span class="text-xs font-medium text-muted-foreground">{{ label() }}</span>
      <span class="text-2xl font-bold tracking-tight">{{ value() }}</span>
      @if (meta()) {
        <span class="text-xs text-muted-foreground">{{ meta() }}</span>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly meta = input<string>();
  readonly tone = input<NonNullable<StatVariants['tone']>>('default');
  readonly class = input<ClassValue>('');

  protected readonly classes = computed(() =>
    mergeClasses(statVariants({ tone: this.tone() }), this.class()),
  );
}
