import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

interface SeoMeta {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  noIndex?: boolean;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  set(opts: SeoMeta): void {
    const fullTitle = opts.title.includes('NextCar')
      ? opts.title
      : `${opts.title} | NextCar Cluj`;

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: opts.description });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: opts.description });

    if (opts.image) {
      this.meta.updateTag({ property: 'og:image', content: opts.image });
    }

    if (opts.canonical) {
      this.meta.updateTag({ rel: 'canonical', href: opts.canonical });
    }

    if (opts.noIndex) {
      this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    } else {
      this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    }
  }

  setCarDetail(car: { brand: string; model: string; year: number; price: number; description: string | null; slug: string; images?: Array<{ filename: string }> }): void {
    this.set({
      title: `${car.brand} ${car.model} ${car.year} — NextCar Cluj`,
      description:
        car.description?.slice(0, 155) ??
        `${car.brand} ${car.model} ${car.year} de vânzare la NextCar Cluj. Preț: €${car.price.toLocaleString('ro-RO')}.`,
      canonical: `https://nextcarcluj.ro/auto-stoc/${car.slug}`,
      image: car.images?.[0]?.filename
        ? `https://nextcarcluj.ro/uploads/${car.images[0].filename}`
        : undefined,
    });
  }
}
