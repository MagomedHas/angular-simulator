import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IUser } from '../interfaces/IUser';
import { PhoneNumberFormatPipe } from '../pipes/phone-number-format.pipe';
import { AnimatedGradientDirective } from '../directives/animated-gradient.directive';
import { BoldOnHoverDirective } from '../directives/bold-on-hover.directive';

@Component({
  selector: 'app-user-card',
  imports: [
    PhoneNumberFormatPipe,
    AnimatedGradientDirective,
    BoldOnHoverDirective
  ],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss',
})
export class UserCardComponent {

  @Input({required: true}) user!: IUser;
  @Output() deleteUser: EventEmitter<number> = new EventEmitter<number>();

}
