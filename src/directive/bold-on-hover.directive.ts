import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appBoldOnHover]',
})
export class BoldOnHoverDirective {

  @HostBinding('style.font-weight') fontWeight: string | null = null;

  @HostListener('mouseenter')
  onEnter(): void {
    this.fontWeight = 'bold'
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.fontWeight = null;
  }

}
