import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../utils/merge-classes';

@Component({
  selector: 'ucam-accordion-item',
  imports: [],
  template: `
    <div class="border-b border-border">
      <button
        type="button"
        class="flex w-full items-center justify-between py-4 text-left text-sm font-medium transition-all hover:underline cursor-pointer"
        [attr.aria-expanded]="open()"
        (click)="open.set(!open())"
      >
        <span>{{ title() }}</span>
        <svg
          class="size-4 shrink-0 text-muted-foreground transition-transform duration-200"
          [class.rotate-180]="open()"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      @if (open()) {
        <div class="pb-4 text-sm text-muted-foreground">
          <ng-content />
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionItemComponent {
  readonly title = input.required<string>();
  readonly open = model<boolean>(false);
}

@Component({
  selector: 'ucam-accordion',
  imports: [],
  template: `
    <div [class]="classes()">
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionComponent {
  readonly class = input<ClassValue>('');
  protected readonly classes = computed(() => mergeClasses('w-full', this.class()));
}
