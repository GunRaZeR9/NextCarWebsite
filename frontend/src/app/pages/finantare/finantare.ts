import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { SeoService } from '../../core/services/seo.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-finantare',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './finantare.html',
  styleUrl: './finantare.scss',
})
export class FinantareComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly seo = inject(SeoService);
  readonly content = signal<Record<string, unknown> | null>(null);

  ngOnInit(): void {
    this.seo.set({
      title: 'Finanțare auto — NextCar Cluj',
      description: 'Opțiuni de finanțare pentru achiziția mașinii tale. Rate avantajoase, aprobare rapidă.',
    });
    this.http.get<{ content: Record<string, unknown> }>(`${environment.apiUrl}/content/finantare`)
      .subscribe({ next: (r) => this.content.set(r.content), error: () => {} });
  }
}
