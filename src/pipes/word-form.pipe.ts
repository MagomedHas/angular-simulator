import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'wordForm',
})
export class WordFormPipe implements PipeTransform {

  transform(num: number | null | string, formOne: string, formTwo: string, formThree: string): string {

    const count: number = Math.abs(Number(num));
    const lastTwo: number = count % 100;
    const lastOne: number = count % 10;

    if (lastTwo >= 11 && lastTwo <= 14) return formThree;
    if (lastOne === 1) return formOne;
    if (lastOne >= 2 && lastOne <= 4) return formTwo;

    return formThree;

  }

}
