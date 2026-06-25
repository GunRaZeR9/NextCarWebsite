import { Component, OnInit, inject, signal, PLATFORM_ID } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { CarsService, Car, CarImage } from '../../../core/services/cars.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-car-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-car-form.html',
  styleUrl: './admin-car-form.scss',
})
export class AdminCarFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly carsService = inject(CarsService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly saving = signal(false);
  readonly error = signal('');
  readonly isEdit = signal(false);
  readonly adminSlug = environment.adminSlug;

  readonly carImages = signal<CarImage[]>([]);
  readonly uploading = signal(false);
  readonly uploadError = signal('');
  readonly dragOver = signal(false);

  editCarId: number | null = null;

  readonly form = this.fb.group({
    brand: ['', Validators.required],
    model: ['', Validators.required],
    slug: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    currency: ['EUR'],
    tva_type: ['nedeductibil'],
    monthly_rate: [null as number | null],
    transmission: ['automata', Validators.required],
    engine_cm3: [null as number | null],
    km: [0, Validators.required],
    horsepower: [null as number | null],
    fuel_type: ['benzina', Validators.required],
    year: [new Date().getFullYear(), Validators.required],
    description: [''],
    is_featured: [false],
    is_top_seller: [false],
    sort_order: [0],
  });

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.isEdit.set(true);
      this.carsService.getBySlug(slug).subscribe((car: Car) => {
        this.editCarId = car.id;
        this.form.patchValue(car as never);
        this.carImages.set(car.images ?? []);
      });
    }

    this.form.get('brand')!.valueChanges.subscribe(() => this.generateSlug());
    this.form.get('model')!.valueChanges.subscribe(() => this.generateSlug());
  }

  private generateSlug(): void {
    if (this.isEdit()) return;
    const brand = this.form.value.brand ?? '';
    const model = this.form.value.model ?? '';
    const slug = `${brand}-${model}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    this.form.patchValue({ slug }, { emitEvent: false });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.saving.set(true);

    const obs = this.editCarId
      ? this.carsService.update(this.editCarId, this.form.value as never)
      : this.carsService.create(this.form.value as never);

    obs.subscribe({
      next: (car) => {
        if (!this.isEdit()) {
          this.editCarId = car.id;
          this.isEdit.set(true);
          this.saving.set(false);
          this.router.navigate([`/admin-${this.adminSlug}/cars/${car.slug}`]);
        } else {
          this.router.navigate([`/admin-${this.adminSlug}/dashboard`]);
        }
      },
      error: () => { this.error.set('Eroare la salvare.'); this.saving.set(false); },
    });
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(true);
  }

  onDragLeave(): void {
    this.dragOver.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(false);
    const files = event.dataTransfer?.files;
    if (files?.length) this.uploadFiles(files);
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) this.uploadFiles(input.files);
    input.value = '';
  }

  uploadFiles(files: FileList): void {
    if (!this.editCarId) return;
    this.uploading.set(true);
    this.uploadError.set('');

    const fd = new FormData();
    Array.from(files).forEach((f) => fd.append('images', f));

    this.http.post<CarImage[]>(`${environment.apiUrl}/upload/cars/${this.editCarId}`, fd)
      .subscribe({
        next: (newImages) => {
          this.carImages.update((imgs) => [...imgs, ...newImages]);
          this.uploading.set(false);
        },
        error: () => {
          this.uploadError.set('Eroare la încărcare. Verificați tipul și dimensiunea fișierelor.');
          this.uploading.set(false);
        },
      });
  }

  deleteImage(img: CarImage): void {
    this.http.delete(`${environment.apiUrl}/upload/images/${img.id}`)
      .subscribe({
        next: () => this.carImages.update((imgs) => imgs.filter((i) => i.id !== img.id)),
      });
  }

  setCover(img: CarImage): void {
    this.http.patch(`${environment.apiUrl}/upload/images/${img.id}/cover`, {})
      .subscribe({
        next: () => this.carImages.update((imgs) =>
          imgs.map((i) => ({ ...i, is_cover: i.id === img.id }))
        ),
      });
  }

  imageUrl(filename: string): string {
    return this.carsService.imageUrl(filename);
  }
}
