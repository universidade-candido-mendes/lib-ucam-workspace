import { ChangeDetectionStrategy, Component, computed, contentChildren, input, model } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../utils/merge-classes';

@Component({
  selector: 'ucam-tab',
  imports: [],
  template: `
    @if (active()) {
      <div class="pt-4">
        <ng-content />
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabComponent {
  readonly id = input.required<string>();
  readonly label = input.required<string>();
  readonly active = input<boolean>(false);
}

@Component({
  selector: 'ucam-tabs',
  imports: [],
  template: `
    <div [class]="wrapperClasses()">
      <div
        class="inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground"
        role="tablist"
        (keydown)="onKeydown($event)"
      >
        @for (tab of tabs(); track tab.id()) {
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="activeTab() === tab.id()"
            class="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all cursor-pointer"
            [class.bg-background]="activeTab() === tab.id()"
            [class.text-foreground]="activeTab() === tab.id()"
            [class.shadow-sm]="activeTab() === tab.id()"
            (click)="activeTab.set(tab.id())"
          >
            {{ tab.label() }}
          </button>
        }
      </div>
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsComponent {
  readonly activeTab = model<string>('');
  readonly class = input<ClassValue>('');
  readonly tabs = contentChildren(TabComponent);

  protected readonly wrapperClasses = computed(() => mergeClasses('w-full', this.class()));

  onKeydown(event: KeyboardEvent): void {
    const list = this.tabs();
    if (!list.length) return;
    const idx = list.findIndex((t) => t.id() === this.activeTab());
    if (event.key === 'ArrowRight') {
      const next = list[(idx + 1) % list.length];
      this.activeTab.set(next.id());
    } else if (event.key === 'ArrowLeft') {
      const prev = list[(idx - 1 + list.length) % list.length];
      this.activeTab.set(prev.id());
    }
  }
}
