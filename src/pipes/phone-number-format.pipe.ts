import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phoneNumberFormat',
})
export class PhoneNumberFormatPipe implements PipeTransform {

  transform(phoneNumber: string, formatMode: 'compact' | 'international'  | 'national' | 'masked'): string {
    phoneNumber = phoneNumber.replace( /[-().+ ]/g, '');
    const defaultCountryCode: string = '7'
    let extension: string = '';
    [phoneNumber, extension] = phoneNumber.split('x')
    if (extension) {extension = ' x' + extension; }
    const countryCode: string = phoneNumber.length > 10 ? phoneNumber.slice(0, -10) : defaultCountryCode;
    const [firstThree, secondThree, firstPair, secondPair ]: string[] =
      [phoneNumber.slice(-10, -7),phoneNumber.slice(-7, -4),
        phoneNumber.slice(-4, -2), phoneNumber.slice(-2)];
    switch (formatMode) {
      case 'compact': return `+${phoneNumber}`;
      case 'international': return `+${countryCode} ${firstThree} ${secondThree} ${firstPair} ${secondPair}${extension ??''}`;
      case 'national': return `${firstThree} ${secondThree} ${firstPair} ${secondPair}${extension??''}`;
      case 'masked': return `+${countryCode} ${firstThree} *** ** ${secondPair}`;
    }
  }

}
