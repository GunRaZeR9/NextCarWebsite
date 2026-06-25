import { Component, Input, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Car, CarsService } from '../../../core/services/cars.service';
import { FormatPricePipe } from '../../pipes/format-price.pipe';

@Component({
  selector: 'app-car-card',
  standalone: true,
  imports: [RouterLink, FormatPricePipe, DecimalPipe],
  templateUrl: './car-card.html',
  styleUrl: './car-card.scss',
})
export class CarCardComponent {
  @Input({ required: true }) car!: Car;

  private readonly carsService = inject(CarsService);

  get coverImage(): string {
    return this.carsService.coverImage(this.car);
  }

  get transmissionLabel(): string {
    return this.car.transmission === 'automata' ? 'Automată' : 'Manuală';
  }

  get fuelLabel(): string {
    const map: Record<string, string> = {
      benzina: 'Benzină',
      diesel: 'Diesel',
      hybrid: 'Hibrid',
      electric: 'Electric',
      gpl: 'GPL',
    };
    return map[this.car.fuel_type] ?? this.car.fuel_type;
  }
}
