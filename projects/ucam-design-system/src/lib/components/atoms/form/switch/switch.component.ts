import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../../utils/merge-classes';

@Component({
  selector: 'ucam-switch',
  imports: [],
  template: `
    <label class="inline-flex items-center gap-2 text-sm font-medium leading-none cursor-pointer" [class.opacity-50]="disabled()" [class.cursor-not-allowed]="disabled()">
      <button
        type="button"
        role="switch"
        [attr.aria-checked]="checked()"
        [disabled]="disabled()"
        [class]="trackClasses()"
        (click)="toggle()"
      >
        <span
          class="pointer-events-none block size-4 rounded-full bg-background shadow-lg ring-0 transition-transform"
          [class.translate-x-4]="checked()"
          [class.translate-x-0]="!checked()"
        ></span>
      </button>
      @if (label()) {
        <span>{{ label() }}</span>
      }
      <ng-content />
    </label>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SwitchComponent {
  readonly checked = model<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly label = input<string>();
  readonly class = input<ClassValue>('');

  protected readonly trackClasses = computed(() =>
    mergeClasses(
      'inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      this.checked() ? 'bg-primary' : 'bg-input',
      this.class(),
    ),
  );

  toggle(): void {
    if (!this.disabled()) {
      this.checked.update((v) => !v);
    }
  }
}
