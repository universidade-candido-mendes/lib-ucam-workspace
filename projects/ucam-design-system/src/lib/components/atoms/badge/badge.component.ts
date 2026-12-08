import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../utils/merge-classes';
import { badgeVariants, type BadgeVariants } from './badge.variants';

@Component({
  selector: 'ucam-badge',
  imports: [],
  template: `
    <span [class]="classes()">
      <ng-content />
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {
  readonly tone = input<NonNullable<BadgeVariants['tone']>>('neutral');
  readonly size = input<NonNullable<BadgeVariants['size']>>('md');
  readonly class = input<ClassValue>('');

  protected readonly classes = computed(() =>
    mergeClasses(
      badgeVariants({
        tone: this.tone(),
        size: this.size(),
      }),
      this.class(),
    ),
  );
}
