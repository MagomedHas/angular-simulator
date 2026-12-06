import { Directive, HostBinding, HostListener, Input, OnChanges, Signal } from '@angular/core';
import { IGradientConfiguration } from '../interfaces/IGradientConfiguration';
import { map, Observable, of, Subject, switchMap, timer } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

const DEFAULT_GRADIENT_CONFIGURATION: Required<IGradientConfiguration> = {
  delay: 1000,
  colors: ['#7c3aed', '#06b6d4'],
  thickness: 2,
};

@Directive({
  selector: '[appAnimatedGradient]',
})
export class AnimatedGradientDirective implements OnChanges {

  @Input() GradientConfiguration: IGradientConfiguration =  { ...DEFAULT_GRADIENT_CONFIGURATION };
  ngOnChanges(): void {
    this.GradientConfiguration = {
      ...DEFAULT_GRADIENT_CONFIGURATION, ...this.GradientConfiguration,
    };
  }


  private readonly hover$: Subject<boolean> = new Subject<boolean>();

  @HostListener('mouseenter')
  onMouseEnter(): void {
    console.log('mouseenter');
    this.hover$.next(true);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.hover$.next(false);
  }

  private readonly gradientActive$: Observable<boolean> = this.hover$.pipe(
    switchMap(isHovered =>
      isHovered
        ? timer(this.GradientConfiguration.delay ?? 1000).pipe(
          map(() => true)
        )
        : of(false)
    )
  );

  private readonly gradientActive: Signal<boolean> = toSignal(
    this.gradientActive$,
    { initialValue: false }
  );

  @HostBinding('class.animated-gradient')
  get isActive(): boolean {
    return this.gradientActive();
  }

  @HostBinding('style.--gradient-thickness')
  get gradientThickness(): string {
    return `${this.GradientConfiguration.thickness}px`;
  }

  @HostBinding('style.--gradient-colors')
  get gradientColors(): string {
    return this.GradientConfiguration.colors?.join(', ') ?? DEFAULT_GRADIENT_CONFIGURATION.colors.join(', ');
  }

}

