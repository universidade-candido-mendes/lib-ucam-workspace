import { Component, ChangeDetectionStrategy, computed, input, output } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../utils/merge-classes';
import { buttonVariants, type ButtonVariants } from './button.variants';

@Component({
  selector: 'ucam-button',
  imports: [],
  template: `
    <button
      [type]="type()"
      [disabled]="disabled() || loading()"
      [attr.aria-busy]="loading() ? 'true' : null"
      [attr.aria-label]="ariaLabel()"
      [class]="classes()"
      (click)="handleClick($event)"
    >
      @if (loading()) {
        <span
          class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        ></span>
      }
      <ng-content />
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  readonly variant = input<NonNullable<ButtonVariants['variant']>>('primary');
  readonly size = input<NonNullable<ButtonVariants['size']>>('md');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input<boolean>(false);
  readonly loading = input<boolean>(false);
  readonly fullWidth = input<boolean>(false);
  readonly ariaLabel = input<string>();
  readonly class = input<ClassValue>('');

  readonly clicked = output<MouseEvent>();

  protected readonly classes = computed(() =>
    mergeClasses(
      buttonVariants({
        variant: this.variant(),
        size: this.size(),
        fullWidth: this.fullWidth(),
      }),
      this.class(),
    ),
  );

  handleClick(event: MouseEvent): void {
    if (!this.disabled() && !this.loading()) {
      this.clicked.emit(event);
    }
  }
}
