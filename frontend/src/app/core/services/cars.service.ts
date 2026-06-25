import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Car {
  id: number;
  brand: string;
  model: string;
  slug: string;
  price: number;
  currency: string;
  tva_type: 'deductibil' | 'nedeductibil';
  monthly_rate: number | null;
  transmission: 'automata' | 'manuala';
  engine_cm3: number | null;
  km: number;
  horsepower: number | null;
  fuel_type: 'benzina' | 'diesel' | 'hybrid' | 'electric' | 'gpl';
  year: number;
  description: string | null;
  is_featured: boolean;
  is_top_seller: boolean;
  images: CarImage[];
  created_at: string;
}

export interface CarImage {
  id: number;
  filename: string;
  sort_order: number;
  is_cover: boolean;
}

export interface CarListResponse {
  items: Car[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface CarFilter {
  brand?: string;
  model?: string;
  year_from?: number;
  year_to?: number;
  price_from?: number;
  price_to?: number;
  km_from?: number;
  km_to?: number;
  transmission?: string;
  fuel_type?: string;
  page?: number;
  limit?: number;
  sort?: string;
}

@Injectable({ providedIn: 'root' })
export class CarsService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/cars`;

  getAll(filter: CarFilter = {}): Observable<CarListResponse> {
    let params = new HttpParams();
    Object.entries(filter).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        params = params.set(key, String(val));
      }
    });
    return this.http.get<CarListResponse>(this.base, { params });
  }

  getBySlug(slug: string): Observable<Car> {
    return this.http.get<Car>(`${this.base}/${slug}`);
  }

  getFeatured(): Observable<Car[]> {
    return this.http.get<Car[]>(`${this.base}/featured`);
  }

  getTopSellers(): Observable<Car[]> {
    return this.http.get<Car[]>(`${this.base}/top-sellers`);
  }

  create(data: Partial<Car>): Observable<Car> {
    return this.http.post<Car>(this.base, data);
  }

  update(id: number, data: Partial<Car>): Observable<Car> {
    return this.http.put<Car>(`${this.base}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  imageUrl(filename: string): string {
    return `${environment.uploadsUrl}/${filename}`;
  }

  coverImage(car: Car): string {
    const cover = car.images?.find((i) => i.is_cover) ?? car.images?.[0];
    return cover ? this.imageUrl(cover.filename) : '/assets/icons/car-placeholder.svg';
  }
}
