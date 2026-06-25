import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-clienti-multumiti',
  standalone: true,
  imports: [],
  templateUrl: './clienti-multumiti.html',
  styleUrl: './clienti-multumiti.scss',
})
export class ClientiMultumitiComponent implements OnInit {
  private readonly seo = inject(SeoService);

  readonly testimonials = [
    { name: 'Alexandru P.', text: 'Servicii excelente, mașina exact ca în poze. Recomand cu toată încrederea — echipa NextCar știe ce face!', car: 'BMW X5', stars: 5 },
    { name: 'Maria D.', text: 'Proces rapid și transparent. Am vândut mașina veche și am cumpărat alta în aceeași zi. Mulțumesc echipei!', car: 'Audi A4', stars: 5 },
    { name: 'Ionuț C.', text: 'Finanțare aprobată în 24h, mașina ridicată a doua zi. Fără surprize neplăcute la contractare.', car: 'Mercedes C-Class', stars: 5 },
    { name: 'Roxana M.', text: 'Am găsit exact ce căutam la un preț corect. Consultantul a fost foarte răbdător și a explicat tot procesul.', car: 'Volkswagen Tiguan', stars: 5 },
    { name: 'Bogdan L.', text: 'Am apelat la serviciul buy-back și am primit o ofertă peste așteptări. Recomand tuturor!', car: 'Toyota RAV4', stars: 4 },
    { name: 'Cristina F.', text: 'Mașina este în stare perfectă, exact cum a fost descrisă. Livrare rapidă și fără bătăi de cap.', car: 'Skoda Octavia', stars: 5 },
  ];

  readonly starsArray = Array.from({ length: 5 }, (_, i) => i + 1);

  ngOnInit(): void {
    this.seo.set({
      title: 'Clienți mulțumiți — NextCar Cluj',
      description: 'Testimoniale de la clienții noștri. Descoperă experiențele lor cu NextCar Cluj.',
    });
  }
}
