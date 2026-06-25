import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarsService, Car } from '../../core/services/cars.service';
import { SeoService } from '../../core/services/seo.service';
import { MotionService } from '../../core/services/motion.service';
import { CarCardComponent } from '../../shared/components/car-card/car-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CarCardComponent, RouterLink, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly carsService = inject(CarsService);
  private readonly seo = inject(SeoService);
  private readonly motion = inject(MotionService);
  private readonly router = inject(Router);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly featuredCars = signal<Car[]>([]);
  readonly loadingFeatured = signal(true);

  // Hero filter widget values
  filterBrand = '';
  filterYear = '';
  filterFuelType = '';
  filterPriceMax = '';

  readonly skeletonArr = [1, 2, 3, 4, 5, 6];

  readonly brands = [
    'Audi', 'BMW', 'Ford', 'Honda', 'Hyundai', 'Kia',
    'Lexus', 'Mercedes-Benz', 'Opel', 'Peugeot', 'Porsche',
    'Range Rover', 'Renault', 'Skoda', 'Toyota', 'Volkswagen', 'Volvo',
  ];

  // Duplicated for seamless CSS marquee loop
  readonly brandMarquee = [...this.brands, ...this.brands];

  readonly years: number[] = Array.from(
    { length: 22 },
    (_, i) => new Date().getFullYear() - i,
  );

  readonly featureCards = [
    { title: 'Mașini verificate', body: 'Fiecare vehicul trece printr-o inspecție tehnică completă înainte de vânzare.' },
    { title: 'Finanțare rapidă', body: 'Aprobare în 24h. Colaborăm cu principalele bănci din România.' },
    { title: 'Buy-back garantat', body: 'Îți cumpărăm mașina actuală la un preț corect de piață.' },
    { title: 'Garanție inclusă', body: 'Garanție comercială 12 luni pentru toate vehiculele din stoc.' },
    { title: 'Consultanță gratuită', body: 'Echipa noastră te ajută să alegi mașina potrivită nevoilor tale.' },
    { title: 'Acte în regulă', body: 'Istoricul complet al vehiculului, RAR și ITP valabil.' },
    { title: 'Stoc diversificat', body: 'Peste 50 de mărci premium disponibile în showroom și online.' },
    { title: 'Localizare centrală', body: 'Showroom în Cluj-Napoca, acces facil și parcare gratuită.' },
  ];

  private ioRef?: IntersectionObserver;

  ngOnInit(): void {
    this.seo.set({
      title: 'NextCar Cluj | Mașini Premium de Vânzare în Cluj-Napoca',
      description:
        'Stoc de mașini premium verificate în Cluj-Napoca. Finanțare rapidă, garanție inclusă, buy-back garantat. Vizitați showroom-ul nostru.',
      canonical: 'https://nextcarcluj.ro/',
    });

    this.carsService.getFeatured().subscribe({
      next: (list) => {
        this.featuredCars.set(list);
        this.loadingFeatured.set(false);
      },
      error: () => this.loadingFeatured.set(false),
    });
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // Hero entrance
    const heroContent = document.querySelector('.hero__content') as HTMLElement | null;
    if (heroContent) this.motion.revealHero(heroContent);

    // Feature-card scroll-triggered stagger
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.feature-card'));
    cards.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
    });

    this.ioRef = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'none';
            this.ioRef!.unobserve(el);
          }
        });
      },
      { threshold: 0.15 },
    );

    cards.forEach((el) => this.ioRef!.observe(el));
  }

  ngOnDestroy(): void {
    this.ioRef?.disconnect();
  }

  search(): void {
    const params: Record<string, string> = {};
    if (this.filterBrand) params['brand'] = this.filterBrand;
    if (this.filterYear) params['year_from'] = this.filterYear;
    if (this.filterFuelType) params['fuel_type'] = this.filterFuelType;
    if (this.filterPriceMax) params['price_to'] = this.filterPriceMax;
    this.router.navigate(['/auto-stoc'], { queryParams: params });
  }
}
