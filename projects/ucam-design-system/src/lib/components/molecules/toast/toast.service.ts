import { Injectable, signal } from '@angular/core';

export interface UcamToast {
  id: string;
  title: string;
  description?: string;
  tone?: 'default' | 'success' | 'danger';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<UcamToast[]>([]);

  show(toast: Omit<UcamToast, 'id'>, durationMs = 3500): void {
    const id = Math.random().toString(36).slice(2, 9);
    this.toasts.update((list) => [...list, { ...toast, id }]);
    if (durationMs > 0) {
      setTimeout(() => this.dismiss(id), durationMs);
    }
  }

  dismiss(id: string): void {
    this.toasts.update((list) => list.filter((t) => t.id !== id));
  }
}
