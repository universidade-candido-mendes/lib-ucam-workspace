import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../utils/merge-classes';
import { descriptionListVariants, type DescriptionListVariants } from './description-list.variants';

export interface UcamDescriptionItem {
  label: string;
  value: string;
  wide?: boolean;
}

@Component({
  selector: 'ucam-description-list',
  imports: [],
  template: `
    <dl [class]="classes()" [attr.aria-label]="ariaLabel()">
      @for (item of items(); track item.label) {
        <div
          class="flex flex-col gap-1 border-b border-border pb-3"
          [class.sm:col-span-full]="item.wide"
        >
          <dt class="text-xs font-medium text-muted-foreground">{{ item.label }}</dt>
          <dd class="text-sm font-medium text-foreground" [innerHTML]="item.value"></dd>
        </div>
      }
    </dl>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DescriptionListComponent {
  readonly items = input.required<UcamDescriptionItem[]>();
  readonly columns = input<NonNullable<DescriptionListVariants['columns']>>(2);
  readonly ariaLabel = input<string>();
  readonly class = input<ClassValue>('');

  protected readonly classes = computed(() =>
    mergeClasses(descriptionListVariants({ columns: this.columns() }), this.class()),
  );
}
