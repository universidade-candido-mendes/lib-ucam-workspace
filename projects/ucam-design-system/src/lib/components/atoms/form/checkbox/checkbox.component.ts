import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../../utils/merge-classes';

@Component({
  selector: 'ucam-checkbox',
  imports: [],
  template: `
    <label class="inline-flex items-center gap-2 text-sm font-medium leading-none cursor-pointer" [class.opacity-50]="disabled()" [class.cursor-not-allowed]="disabled()">
      <button
        type="button"
        role="checkbox"
        [attr.aria-checked]="checked()"
        [disabled]="disabled()"
        [class]="boxClasses()"
        (click)="toggle()"
      >
        @if (checked()) {
          <svg class="size-3.5 text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        }
      </button>
      @if (label()) {
        <span>{{ label() }}</span>
      }
      <ng-content />
    </label>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckboxComponent {
  readonly checked = model<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly label = input<string>();
  readonly class = input<ClassValue>('');

  protected readonly boxClasses = computed(() =>
    mergeClasses(
      'flex size-4 shrink-0 items-center justify-center rounded-sm border border-primary shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      this.checked() ? 'bg-primary text-primary-foreground' : 'bg-background',
      this.class(),
    ),
  );

  toggle(): void {
    if (!this.disabled()) {
      this.checked.update((v) => !v);
    }
  }
}
