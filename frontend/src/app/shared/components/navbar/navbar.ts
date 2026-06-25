import {
  Component,
  OnInit,
  OnDestroy,
  HostListener,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent implements OnInit, OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly scrolled = signal(false);
  readonly mobileOpen = signal(false);

  private scrollHandler = () => {
    this.scrolled.set(window.scrollY > 80);
  };

  readonly navLinks = [
    { label: 'Mașini', href: '/auto-stoc' },
    { label: 'Finanțare', href: '/finantare' },
    { label: 'Leasing', href: '/leasing' },
    { label: 'Buy-back', href: '/buy-back' },
    { label: 'Clienți mulțumiți', href: '/clienti-multumiti' },
    { label: 'Contact', href: '/contact' },
  ];

  ngOnInit(): void {
    if (this.isBrowser) {
      window.addEventListener('scroll', this.scrollHandler, { passive: true });
    }
  }

  toggleMobile(): void {
    this.mobileOpen.update((v) => !v);
  }

  closeMobile(): void {
    this.mobileOpen.set(false);
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
  }
}
