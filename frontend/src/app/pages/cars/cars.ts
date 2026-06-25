import { Component, OnInit, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CarsService, Car, CarFilter, CarListResponse } from '../../core/services/cars.service';
import { SeoService } from '../../core/services/seo.service';
import { CarCardComponent } from '../../shared/components/car-card/car-card';

@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [CarCardComponent, FormsModule, RouterLink],
  templateUrl: './cars.html',
  styleUrl: './cars.scss',
})
export class CarsComponent implements OnInit, OnDestroy {
  private readonly carsService = inject(CarsService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly result = signal<CarListResponse | null>(null);
  readonly loading = signal(true);
  readonly drawerOpen = signal(false);
  readonly skeletonArr = Array.from({ length: 12 }, (_, i) => i);

  // Filter form field values (synced from/to URL query params)
  filterBrand = '';
  filterYearFrom = '';
  filterYearTo = '';
  filterPriceFrom = '';
  filterPriceTo = '';
  filterKmFrom = '';
  filterKmTo = '';
  filterFuel = '';
  filterTransmission = '';
  sortValue = 'created_at:desc';

  private presetFilter: Partial<CarFilter> = {};
  private sub?: Subscription;

  readonly brands = [
    'Audi', 'BMW', 'Ford', 'Honda', 'Hyundai', 'Kia',
    'Lexus', 'Mercedes-Benz', 'Opel', 'Peugeot', 'Porsche',
    'Range Rover', 'Renault', 'Skoda', 'Suzuki', 'Toyota',
    'Volkswagen', 'Volvo',
  ];

  readonly years: number[] = Array.from(
    { length: 25 },
    (_, i) => new Date().getFullYear() - i,
  );

  readonly fuelOptions = [
    { value: '', label: 'Toate' },
    { value: 'benzina', label: 'Benzină' },
    { value: 'diesel', label: 'Diesel' },
    { value: 'hybrid', label: 'Hibrid' },
    { value: 'electric', label: 'Electric' },
    { value: 'gpl', label: 'GPL' },
  ];

  readonly transmissionOptions = [
    { value: '', label: 'Toate' },
    { value: 'automata', label: 'Automată' },
    { value: 'manuala', label: 'Manuală' },
  ];

  ngOnInit(): void {
    this.presetFilter = this.route.snapshot.data['filter'] ?? {};
    this.seo.set({
      title: this.route.snapshot.data['title'] ?? 'Mașini în stoc — NextCar Cluj',
      description:
        'Mașini verificate de vânzare la Cluj. Filtrează după marcă, model, preț, km și combustibil.',
    });

    // Subscribe to query params — syncs form state & loads cars on every URL change
    this.sub = this.route.queryParams.subscribe((params) => {
      this.filterBrand = params['brand'] ?? '';
      this.filterYearFrom = params['year_from'] ?? '';
      this.filterYearTo = params['year_to'] ?? '';
      this.filterPriceFrom = params['price_from'] ?? '';
      this.filterPriceTo = params['price_to'] ?? '';
      this.filterKmFrom = params['km_from'] ?? '';
      this.filterKmTo = params['km_to'] ?? '';
      this.filterFuel = params['fuel_type'] ?? '';
      this.filterTransmission = params['transmission'] ?? '';
      this.sortValue = params['sort'] ?? (this.presetFilter['sort'] as string) ?? 'created_at:desc';
      this.loadCars(params);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private loadCars(params: Record<string, string> = {}): void {
    const filter: CarFilter = {
      ...this.presetFilter,
      sort: this.sortValue,
      page: params['page'] ? Number(params['page']) : 1,
      limit: 12,
    };
    if (this.filterBrand) filter.brand = this.filterBrand;
    if (this.filterYearFrom) filter.year_from = Number(this.filterYearFrom);
    if (this.filterYearTo) filter.year_to = Number(this.filterYearTo);
    if (this.filterPriceFrom) filter.price_from = Number(this.filterPriceFrom);
    if (this.filterPriceTo) filter.price_to = Number(this.filterPriceTo);
    if (this.filterKmFrom) filter.km_from = Number(this.filterKmFrom);
    if (this.filterKmTo) filter.km_to = Number(this.filterKmTo);
    if (this.filterFuel) filter.fuel_type = this.filterFuel;
    if (this.filterTransmission) filter.transmission = this.filterTransmission;

    this.loading.set(true);
    this.carsService.getAll(filter).subscribe({
      next: (res) => {
        this.result.set(res);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  applyFilter(): void {
    this.navigateWithParams({ page: 1 });
    this.drawerOpen.set(false);
  }

  onSortChange(): void {
    this.navigateWithParams({ sort: this.sortValue, page: 1 });
  }

  goToPage(page: number): void {
    this.navigateWithParams({ page });
    if (this.isBrowser) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetFilter(): void {
    this.filterBrand = '';
    this.filterYearFrom = '';
    this.filterYearTo = '';
    this.filterPriceFrom = '';
    this.filterPriceTo = '';
    this.filterKmFrom = '';
    this.filterKmTo = '';
    this.filterFuel = '';
    this.filterTransmission = '';
    this.navigateWithParams({ page: 1 });
  }

  clearBrand(): void { this.filterBrand = ''; this.applyFilter(); }
  clearYear(): void   { this.filterYearFrom = ''; this.filterYearTo = ''; this.applyFilter(); }
  clearFuel(): void   { this.filterFuel = ''; this.applyFilter(); }
  clearTrans(): void  { this.filterTransmission = ''; this.applyFilter(); }
  clearPrice(): void  { this.filterPriceFrom = ''; this.filterPriceTo = ''; this.applyFilter(); }

  toggleDrawer(): void {
    this.drawerOpen.update((v) => !v);
  }

  get currentPage(): number {
    return Number(this.route.snapshot.queryParams['page'] ?? 1);
  }

  get hasActiveFilters(): boolean {
    return !!(
      this.filterBrand || this.filterYearFrom || this.filterYearTo ||
      this.filterPriceFrom || this.filterPriceTo || this.filterFuel || this.filterTransmission
    );
  }

  pageNumbers(): (number | '...')[] {
    const total = this.result()?.pages ?? 1;
    const cur = this.currentPage;

    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

    const pages: (number | '...')[] = [1];
    if (cur > 3) pages.push('...');
    for (let i = Math.max(2, cur - 1); i <= Math.min(total - 1, cur + 1); i++) {
      pages.push(i);
    }
    if (cur < total - 2) pages.push('...');
    if (total > 1) pages.push(total);
    return pages;
  }

  private navigateWithParams(extra: Record<string, unknown> = {}): void {
    const qp: Record<string, string | number | undefined> = {};
    if (this.filterBrand)       qp['brand'] = this.filterBrand;
    if (this.filterYearFrom)    qp['year_from'] = this.filterYearFrom;
    if (this.filterYearTo)      qp['year_to'] = this.filterYearTo;
    if (this.filterPriceFrom)   qp['price_from'] = this.filterPriceFrom;
    if (this.filterPriceTo)     qp['price_to'] = this.filterPriceTo;
    if (this.filterKmFrom)      qp['km_from'] = this.filterKmFrom;
    if (this.filterKmTo)        qp['km_to'] = this.filterKmTo;
    if (this.filterFuel)        qp['fuel_type'] = this.filterFuel;
    if (this.filterTransmission) qp['transmission'] = this.filterTransmission;
    qp['sort'] = this.sortValue;
    Object.assign(qp, extra);

    this.router.navigate([], { queryParams: qp, queryParamsHandling: 'replace' });
  }
}
