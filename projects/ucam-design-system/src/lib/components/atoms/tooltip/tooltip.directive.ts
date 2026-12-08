import { Directive, ElementRef, HostListener, inject, input, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
  selector: '[ucamTooltip]',
})
export class TooltipDirective implements OnDestroy {
  readonly ucamTooltip = input.required<string>();
  readonly position = input<'top' | 'bottom'>('top');

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private tooltipEl: HTMLElement | null = null;

  @HostListener('mouseenter')
  show(): void {
    const text = this.ucamTooltip();
    if (!text || this.tooltipEl) return;

    const tip = this.renderer.createElement('div');
    this.renderer.setProperty(tip, 'textContent', text);
    this.renderer.setAttribute(tip, 'role', 'tooltip');
    this.renderer.setStyle(tip, 'position', 'fixed');
    this.renderer.setStyle(tip, 'z-index', '50');
    tip.className =
      'pointer-events-none rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground shadow-md';

    this.renderer.appendChild(document.body, tip);

    const rect = this.el.nativeElement.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();
    const left = rect.left + rect.width / 2 - tipRect.width / 2;
    const top =
      this.position() === 'top' ? rect.top - tipRect.height - 6 : rect.bottom + 6;

    this.renderer.setStyle(tip, 'left', `${Math.max(8, left)}px`);
    this.renderer.setStyle(tip, 'top', `${Math.max(8, top)}px`);
    this.tooltipEl = tip;
  }

  @HostListener('mouseleave')
  @HostListener('blur')
  hide(): void {
    if (this.tooltipEl) {
      this.renderer.removeChild(document.body, this.tooltipEl);
      this.tooltipEl = null;
    }
  }

  ngOnDestroy(): void {
    this.hide();
  }
}
