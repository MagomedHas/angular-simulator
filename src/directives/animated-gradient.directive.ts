import { Directive, HostBinding, HostListener, Input, OnChanges } from '@angular/core';
import { IGradientConfiguration } from '../interfaces/IGradientConfiguration';
import { map, Observable, of, Subject, switchMap, timer } from 'rxjs';

@Directive({
  selector: '[appAnimatedGradient]',
})
export class AnimatedGradientDirective implements OnChanges {

  @Input() GradientConfiguration: IGradientConfiguration = {};

  @HostBinding('class.animated-gradient') isActive: boolean = false;

  private DEFAULT_GRADIENT_CONFIGURATION: Required<IGradientConfiguration> = {
    delay: 1000,
    colors: ['#7c3aed', '#06b6d4'],
    thickness: 2,
  };

  private hover$: Subject<boolean> = new Subject<boolean>();

  private gradientActive$: Observable<boolean> = this.hover$.pipe(
    switchMap(isHovered =>
      isHovered
        ? timer(this.GradientConfiguration.delay ?? 1000).pipe(
          map(() => true)
        )
        : of(false)
    )
  );

  constructor() {
    this.gradientActive$.subscribe(isActive => this.isActive = isActive);
    this.GradientConfiguration = { ...this.DEFAULT_GRADIENT_CONFIGURATION };
  }

  ngOnChanges(): void {
    this.GradientConfiguration = {
      ...this.DEFAULT_GRADIENT_CONFIGURATION, ...this.GradientConfiguration,
    };
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    console.log('mouseenter');
    this.hover$.next(true);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.hover$.next(false);
  }

  @HostBinding('style.--gradient-thickness')
  get gradientThickness(): string {
    return `${this.GradientConfiguration.thickness}px`;
  }

  @HostBinding('style.--gradient-colors')
  get gradientColors(): string {
    return this.GradientConfiguration.colors?.join(', ') ??
      this.DEFAULT_GRADIENT_CONFIGURATION.colors.join(', ');
  }

}

