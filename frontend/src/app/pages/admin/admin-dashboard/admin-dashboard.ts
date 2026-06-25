import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarsService, Car, CarListResponse } from '../../../core/services/cars.service';
import { AdminAuthService } from '../../../core/services/admin-auth.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, DecimalPipe, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboardComponent implements OnInit {
  private readonly carsService = inject(CarsService);
  private readonly auth = inject(AdminAuthService);
  private readonly router = inject(Router);

  readonly result = signal<CarListResponse | null>(null);
  readonly loading = signal(true);
  readonly adminSlug = environment.adminSlug;
  readonly searchQuery = signal('');
  readonly filterBrand = signal('');
  readonly deleteModal = signal<Car | null>(null);
  readonly updatingId = signal<number | null>(null);

  readonly filteredCars = computed(() => {
    const cars = this.result()?.items || [];
    const query = this.searchQuery().toLowerCase();
    const brand = this.filterBrand().toLowerCase();

    return cars.filter((car) => {
      const matchesSearch = !query ||
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query);
      const matchesBrand = !brand || car.brand.toLowerCase() === brand;
      return matchesSearch && matchesBrand;
    });
  });

  readonly stats = computed(() => {
    const cars = this.result()?.items || [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayCount = cars.filter((c) => {
      const created = new Date(c.created_at);
      created.setHours(0, 0, 0, 0);
      return created.getTime() === today.getTime();
    }).length;

    return {
      total: cars.length,
      featured: cars.filter((c) => c.is_featured).length,
      topSellers: cars.filter((c) => c.is_top_seller).length,
      addedToday: todayCount,
    };
  });

  readonly uniqueBrands = computed(() => {
    const cars = this.result()?.items || [];
    return [...new Set(cars.map((c) => c.brand))].sort();
  });

  ngOnInit(): void {
    this.loadCars();
  }

  private loadCars(): void {
    this.loading.set(true);
    this.carsService.getAll({ page: 1, limit: 100 }).subscribe({
      next: (r) => { this.result.set(r); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  toggleFeatured(car: Car): void {
    this.updatingId.set(car.id);
    this.carsService.update(car.id, { is_featured: !car.is_featured }).subscribe({
      next: () => {
        this.result.update((r) =>
          r ? {
            ...r,
            items: r.items.map((c) =>
              c.id === car.id ? { ...c, is_featured: !c.is_featured } : c
            ),
          } : r
        );
        this.updatingId.set(null);
      },
      error: () => this.updatingId.set(null),
    });
  }

  toggleTopSeller(car: Car): void {
    this.updatingId.set(car.id);
    this.carsService.update(car.id, { is_top_seller: !car.is_top_seller }).subscribe({
      next: () => {
        this.result.update((r) =>
          r ? {
            ...r,
            items: r.items.map((c) =>
              c.id === car.id ? { ...c, is_top_seller: !c.is_top_seller } : c
            ),
          } : r
        );
        this.updatingId.set(null);
      },
      error: () => this.updatingId.set(null),
    });
  }

  openDeleteModal(car: Car): void {
    this.deleteModal.set(car);
  }

  closeDeleteModal(): void {
    this.deleteModal.set(null);
  }

  confirmDelete(): void {
    const car = this.deleteModal();
    if (!car) return;

    this.updatingId.set(car.id);
    this.carsService.delete(car.id).subscribe({
      next: () => {
        this.result.update((r) =>
          r ? { ...r, items: r.items.filter((c) => c.id !== car.id) } : r
        );
        this.closeDeleteModal();
        this.updatingId.set(null);
      },
      error: () => this.updatingId.set(null),
    });
  }

  getCoverImage(car: Car): string {
    return this.carsService.coverImage(car);
  }

  logout(): void {
    this.auth.logout();
  }
}
