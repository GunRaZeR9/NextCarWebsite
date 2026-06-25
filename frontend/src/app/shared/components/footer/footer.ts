import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  readonly year = new Date().getFullYear();

  readonly links = [
    { label: 'Mașini', href: '/auto-stoc' },
    { label: 'Finanțare', href: '/finantare' },
    { label: 'Leasing', href: '/leasing' },
    { label: 'Buy-back', href: '/buy-back' },
    { label: 'Contact', href: '/contact' },
    { label: 'Clienți mulțumiți', href: '/clienti-multumiti' },
  ];
}
