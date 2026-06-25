import { Component, OnInit, OnDestroy, PLATFORM_ID, inject, signal, computed, HostListener } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { isPlatformBrowser, DecimalPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { CarsService, Car } from '../../core/services/cars.service';
import { SeoService } from '../../core/services/seo.service';
import { CarCardComponent } from '../../shared/components/car-card/car-card';
import { FormatPricePipe } from '../../shared/pipes/format-price.pipe';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-car-detail',
  standalone: true,
  imports: [CarCardComponent, RouterLink, ReactiveFormsModule, FormatPricePipe, DecimalPipe],
  templateUrl: './car-detail.html',
  styleUrl: './car-detail.scss',
})
export class CarDetailComponent implements OnInit, OnDestroy {
  private readonly carsService = inject(CarsService);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly car = signal<Car | null>(null);
  readonly loading = signal(true);
  readonly activeImage = signal(0);
  readonly lightboxOpen = signal(false);
  readonly similarCars = signal<Car[]>([]);
  readonly submitting = signal(false);
  readonly submitted = signal(false);

  private sub?: Subscription;

  readonly contactForm = this.fb.group({
    name: ['', Validators.required],
    phone: ['', Validators.required],
    message: [''],
    carSlug: [''],
    carName: [''],
  });

  readonly carSpecs = computed(() => {
    const c = this.car();
    if (!c) return [];
    const specs: { label: string; value: string }[] = [
      { label: 'An fabricație', value: c.year.toString() },
      { label: 'Kilometraj', value: `${c.km.toLocaleString('ro-RO')} km` },
      { label: 'Combustibil', value: c.fuel_type },
      { label: 'Transmisie', value: c.transmission },
      { label: 'TVA', value: c.tva_type === 'deductibil' ? 'Deductibil' : 'Nedeductibil' },
      { label: 'Marcă', value: c.brand },
    ];
    if (c.engine_cm3) {
      specs.splice(4, 0, { label: 'Motorizare', value: `${c.engine_cm3.toLocaleString('ro-RO')} cm³` });
    }
    if (c.horsepower) {
      specs.splice(5, 0, { label: 'Putere', value: `${c.horsepower} CP` });
    }
    return specs;
  });

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug')!;
    this.sub = this.carsService.getBySlug(slug).subscribe({
      next: (c) => {
        this.car.set(c);
        this.seo.setCarDetail(c);
        this.loading.set(false);
        this.contactForm.patchValue({ carSlug: c.slug, carName: `${c.brand} ${c.model}` });
        this.loadSimilar(c);
      },
      error: () => this.loading.set(false),
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    if (this.isBrowser) document.body.style.overflow = '';
  }

  private loadSimilar(c: Car): void {
    this.carsService.getAll({ brand: c.brand, limit: 4 }).subscribe({
      next: (res) => {
        this.similarCars.set(res.items.filter((x) => x.id !== c.id).slice(0, 3));
      },
    });
  }

  setActive(index: number): void {
    this.activeImage.set(index);
  }

  openLightbox(index: number): void {
    this.activeImage.set(index);
    this.lightboxOpen.set(true);
    if (this.isBrowser) document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxOpen.set(false);
    if (this.isBrowser) document.body.style.overflow = '';
  }

  prevImage(): void {
    const len = this.car()?.images.length ?? 1;
    this.activeImage.update((i) => (i - 1 + len) % len);
  }

  nextImage(): void {
    const len = this.car()?.images.length ?? 1;
    this.activeImage.update((i) => (i + 1) % len);
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent): void {
    if (!this.lightboxOpen()) return;
    if (e.key === 'ArrowLeft') this.prevImage();
    if (e.key === 'ArrowRight') this.nextImage();
    if (e.key === 'Escape') this.closeLightbox();
  }

  isInvalid(field: string): boolean {
    const ctrl = this.contactForm.get(field);
    return !!(ctrl?.invalid && ctrl.touched);
  }

  submitContact(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const c = this.car();
    this.http
      .post(`${environment.apiUrl}/contact`, {
        ...this.contactForm.value,
        subject: `Interes auto: ${c?.brand} ${c?.model}`,
      })
      .subscribe({
        next: () => {
          this.submitted.set(true);
          this.submitting.set(false);
        },
        error: () => this.submitting.set(false),
      });
  }

  imageUrl(filename: string): string {
    return this.carsService.imageUrl(filename);
  }

  coverImageUrl(c: Car): string {
    return this.carsService.coverImage(c);
  }
}
