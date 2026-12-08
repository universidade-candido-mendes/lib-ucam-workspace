import { ChangeDetectionStrategy, Component, computed, HostListener, input, model } from '@angular/core';
import { type ClassValue } from 'clsx';

import { mergeClasses } from '../../../utils/merge-classes';

@Component({
  selector: 'ucam-dialog',
  imports: [],
  template: `
    @if (open()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs" (click)="closeOnBackdrop() && open.set(false)">
        <div
          [class]="dialogClasses()"
          role="dialog"
          aria-modal="true"
          (click)="$event.stopPropagation()"
        >
          @if (title() || description()) {
            <div class="mb-4 flex flex-col gap-1.5">
              @if (title()) {
                <h2 class="text-lg font-semibold leading-none tracking-tight">{{ title() }}</h2>
              }
              @if (description()) {
                <p class="text-sm text-muted-foreground">{{ description() }}</p>
              }
            </div>
          }
          <ng-content />
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogComponent {
  readonly open = model<boolean>(false);
  readonly title = input<string>();
  readonly description = input<string>();
  readonly closeOnBackdrop = input<boolean>(true);
  readonly class = input<ClassValue>('');

  protected readonly dialogClasses = computed(() =>
    mergeClasses(
      'relative w-full max-w-lg rounded-lg border border-border bg-background p-6 text-foreground shadow-lg',
      this.class(),
    ),
  );

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) {
      this.open.set(false);
    }
  }
}
