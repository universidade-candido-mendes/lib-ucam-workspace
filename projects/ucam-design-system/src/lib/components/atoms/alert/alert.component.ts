import { Component, ChangeDetectionStrategy, computed, input, output } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../utils/merge-classes';
import { alertVariants, type AlertVariants } from './alert.variants';

@Component({
  selector: 'ucam-alert',
  imports: [],
  template: `
    <div
      [class]="classes()"
      [attr.role]="tone() === 'danger' || tone() === 'warning' ? 'alert' : 'status'"
    >
      <div class="flex flex-col gap-1">
        @if (title()) {
          <strong class="font-medium leading-none tracking-tight">{{ title() }}</strong>
        }
        <div class="text-sm [&_p]:leading-relaxed">
          <ng-content />
        </div>
      </div>
      @if (dismissible()) {
        <button
          type="button"
          class="inline-flex size-6 shrink-0 items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          aria-label="Fechar alerta"
          (click)="dismissed.emit()"
        >
          ×
        </button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertComponent {
  readonly tone = input<NonNullable<AlertVariants['tone']>>('info');
  readonly title = input<string>();
  readonly dismissible = input<boolean>(false);
  readonly class = input<ClassValue>('');

  readonly dismissed = output<void>();

  protected readonly classes = computed(() =>
    mergeClasses(alertVariants({ tone: this.tone() }), this.class()),
  );
}
