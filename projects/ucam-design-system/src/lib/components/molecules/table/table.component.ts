import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../utils/merge-classes';
import { tableVariants } from './table.variants';

@Component({
  selector: 'ucam-table',
  imports: [],
  template: `
    <div
      class="relative w-full overflow-auto rounded-lg border border-border"
      role="region"
      [attr.aria-label]="ariaLabel() || caption() || 'Tabela de dados'"
      tabindex="0"
    >
      <table [class]="classes()">
        @if (caption()) {
          <caption class="mt-4 text-sm text-muted-foreground">{{ caption() }}</caption>
        }
        <ng-content />
      </table>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent {
  readonly compact = input<boolean>(false);
  readonly striped = input<boolean>(false);
  readonly caption = input<string>();
  readonly ariaLabel = input<string>();
  readonly class = input<ClassValue>('');

  protected readonly classes = computed(() =>
    mergeClasses(
      tableVariants({
        compact: this.compact(),
        striped: this.striped(),
      }),
      this.class(),
    ),
  );
}
