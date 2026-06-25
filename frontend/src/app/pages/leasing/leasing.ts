import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { SeoService } from '../../core/services/seo.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-leasing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './leasing.html',
  styleUrl: './leasing.scss',
})
export class LeasingComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly seo = inject(SeoService);
  readonly content = signal<Record<string, unknown> | null>(null);

  ngOnInit(): void {
    this.seo.set({
      title: 'Leasing auto — NextCar Cluj',
      description: 'Soluții de leasing pentru mașini premium. Contracte flexibile, condiții avantajoase.',
    });
    this.http.get<{ content: Record<string, unknown> }>(`${environment.apiUrl}/content/leasing`)
      .subscribe({ next: (r) => this.content.set(r.content), error: () => {} });
  }
}
