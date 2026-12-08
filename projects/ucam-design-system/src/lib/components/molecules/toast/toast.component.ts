import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from './toast.service';

@Component({
  selector: 'ucam-toaster',
  imports: [],
  template: `
    <div class="fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          class="flex items-start justify-between gap-3 rounded-lg border border-border bg-background p-4 text-foreground shadow-lg"
          [class.border-destructive/50]="toast.tone === 'danger'"
          [class.border-emerald-500/40]="toast.tone === 'success'"
          role="status"
        >
          <div class="flex flex-col gap-1">
            <strong class="text-sm font-semibold">{{ toast.title }}</strong>
            @if (toast.description) {
              <p class="text-xs text-muted-foreground">{{ toast.description }}</p>
            }
          </div>
          <button
            type="button"
            class="text-muted-foreground hover:text-foreground cursor-pointer"
            (click)="toastService.dismiss(toast.id)"
            aria-label="Fechar notificação"
          >
            ×
          </button>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToasterComponent {
  protected readonly toastService = inject(ToastService);
}
