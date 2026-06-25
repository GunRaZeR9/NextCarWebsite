import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'formatPrice', standalone: true })
export class FormatPricePipe implements PipeTransform {
  transform(value: number, currency = 'EUR', compact = false): string {
    if (compact && value >= 1000) {
      const k = value / 1000;
      return `€ ${k % 1 === 0 ? k : k.toFixed(1)}K`;
    }
    const formatted = value.toLocaleString('ro-RO');
    return currency === 'EUR' ? `€ ${formatted}` : `${formatted} ${currency}`;
  }
}
