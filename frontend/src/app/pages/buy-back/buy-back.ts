import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { SeoService } from '../../core/services/seo.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-buy-back',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './buy-back.html',
  styleUrl: './buy-back.scss',
})
export class BuyBackComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly seo = inject(SeoService);
  readonly content = signal<Record<string, unknown> | null>(null);

  ngOnInit(): void {
    this.seo.set({
      title: 'Buy-back — NextCar Cluj',
      description: 'Vindem mașina ta și cumpărăm alta. Evaluare corectă, proces rapid.',
    });
    this.http.get<{ content: Record<string, unknown> }>(`${environment.apiUrl}/content/buy-back`)
      .subscribe({ next: (r) => this.content.set(r.content), error: () => {} });
  }
}
