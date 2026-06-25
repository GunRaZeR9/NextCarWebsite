# Home Page — Design & Layout Spec
**Route:** `/`  
**Component:** `HomeComponent` (`frontend/src/app/pages/home/`)  
**SSR:** Yes — fully server-rendered for SEO  
**Priority:** Critical — first impression, primary conversion funnel  

---

## Page Overview

The home page establishes brand credibility and funnels visitors toward the inventory. It contains six distinct sections, rendered top-to-bottom:

1. **Navbar** (fixed, global)
2. **Hero** — Full-viewport, search widget, headline
3. **"De ce să ne alegi pe noi?"** — 8 feature cards
4. **Brand Logos Carousel** — Auto-scroll marquee of car brands
5. **"Adăugate recent"** — Last 6 cars added, card grid
6. **Footer** (global)

---

## Section 1: Hero

### Layout
```
┌─────────────────────────────────────────────────────────┐
│  NAVBAR (fixed, transparent → solid on scroll)           │
├─────────────────────────────────────────────────────────┤
│                                                          │
│   [Background: full-bleed dark image/gradient overlay]   │
│                                                          │
│   ┌───────────────────────────────────┐                  │
│   │  OVERLINE: "Mașini premium"        │                  │
│   │                                    │                  │
│   │  H1: "Mașini auto premium         │                  │
│   │       în Cluj-Napoca"              │                  │
│   │                                    │                  │
│   │  SUBHEAD: "Stoc verificat. Garanție│                  │
│   │  inclusa. Finanțare rapidă."       │                  │
│   │                                    │                  │
│   │  [BTN: Vezi stocul] [BTN: Contact] │                  │
│   └───────────────────────────────────┘                  │
│                                                          │
│   ┌─────────────────────────────────────────────────┐    │
│   │    SEARCH / FILTER WIDGET                        │    │
│   │  [Marca ▾] [Model ▾] [An ▾] [Preț ▾] [Cauta →]  │    │
│   └─────────────────────────────────────────────────┘    │
│                                                          │
│                    ▼ scroll indicator                    │
└─────────────────────────────────────────────────────────┘
```

### Hero Dimensions
- **Height:** `100svh` (safe viewport height, handles mobile browser chrome)
- **Min-height:** 640px (prevents collapse on very short screens)
- **Background:** CSS gradient overlay on a high-quality dealership/car photo
- **Overlay:** `linear-gradient(to bottom, rgba(10,10,12,0.5) 0%, rgba(10,10,12,0.8) 60%, rgba(10,10,12,1) 100%)`

### Hero Background Options
Option A (static image): A wide-angle shot of the showroom or a premium car  
Option B (gradient only): `background: radial-gradient(ellipse at 60% 30%, #1E1C14 0%, #0A0A0C 70%)`  
Option C: Dark gradient + subtle animated particle texture via canvas  

**Recommended:** Option A — real dealership photo with overlay, creates immediate trust.

### Hero Content SCSS
```scss
// hero.component.scss
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 120px var(--space-container-pad) 80px;
  overflow: hidden;

  @include bp(xl) {
    align-items: flex-start;
    padding-left: calc((100vw - var(--space-container)) / 2 + var(--space-container-pad));
  }
}

.hero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 40%;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgba(10, 10, 12, 0.45) 0%,
      rgba(10, 10, 12, 0.75) 55%,
      rgba(10, 10, 12, 1.0) 100%
    );
  }
}

.hero__content {
  position: relative;
  z-index: 1;
  max-width: 680px;
}

.hero__overline {
  @include overline;
  margin-bottom: var(--space-4);
  opacity: 0; // GSAP will animate in
}

.hero__title {
  @include text-hero;
  margin-bottom: var(--space-6);
  opacity: 0; // GSAP split text animate
  overflow: hidden;
}

.hero__subtitle {
  font-size: clamp(16px, 2vw, 18px);
  color: var(--color-text-secondary);
  line-height: 1.65;
  margin-bottom: var(--space-8);
  max-width: 500px;
  opacity: 0; // GSAP animate
}

.hero__actions {
  display: flex;
  gap: var(--space-4);
  flex-wrap: wrap;
  opacity: 0;
}

.hero__scroll-hint {
  position: absolute;
  bottom: 180px; // above the filter widget
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-text-disabled);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  animation: scroll-hint-bob 2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) { animation: none; }
}

@keyframes scroll-hint-bob {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50%       { transform: translateX(-50%) translateY(6px); }
}
```

### Hero GSAP Animation Timeline
```typescript
// hero.component.ts — ngAfterViewInit
initHeroAnimation() {
  const tl = gsap.timeline({ delay: 0.2 });

  // 1. Overline fades in
  tl.to('.hero__overline', { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });

  // 2. Title: SplitText word-by-word reveal
  const split = new SplitText('.hero__title', { type: 'words,lines' });
  tl.set('.hero__title', { opacity: 1 });
  tl.from(split.words, {
    opacity: 0,
    y: '110%',
    rotationX: -30,
    transformOrigin: '0% 50% -50px',
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.04,
  }, '-=0.2');

  // 3. Subtitle
  tl.to('.hero__subtitle', { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3');

  // 4. CTA buttons
  tl.to('.hero__actions', { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '-=0.2');
}
```

### Hero Search Filter Widget
```
┌────────────────────────────────────────────────────────────┐
│  Marca ▾  │  Model ▾  │  An ▾  │  Preț max ▾  │ [Cauta →] │
└────────────────────────────────────────────────────────────┘
```

**Position:** Bottom of hero, centered, overlaps the hero → next section boundary  
**Width:** min(100%, 900px)  
**Background:** `var(--color-surface)` with border `var(--color-border)` + `backdrop-filter: blur(20px)`  
**Border-radius:** `var(--radius-xl)` — 16px  
**Shadow:** `var(--shadow-lg)` + subtle gold glow on focus  

```scss
.hero-filter {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translate(-50%, 50%); // Overlaps into next section
  width: min(calc(100% - 32px), 900px);
  padding: var(--space-4) var(--space-5);
  background: rgba(20, 20, 24, 0.9);
  backdrop-filter: blur(20px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  display: grid;
  gap: var(--space-3);
  grid-template-columns: 1fr;
  z-index: var(--z-raised);

  @include bp(md) {
    grid-template-columns: repeat(4, 1fr) auto;
    align-items: center;
  }

  select {
    @extend .input-field;
    background: var(--color-surface-2);
  }

  .btn-search {
    @extend .btn-primary;
    width: 100%;
    justify-content: center;
    white-space: nowrap;

    @include bp(md) { width: auto; }
  }
}
```

**Mobile behavior:** Stacks vertically (4 selects + button in a single column). Add padding-bottom to hero to accommodate stacked height (~260px).

### Hero Responsive Behavior
| Breakpoint | Title size | Layout change |
|---|---|---|
| 375px | 36px | Content centered, filter stacked |
| 768px | 48px | Content left-aligned |
| 1024px | 60px | Filter inline (4 cols + button) |
| 1440px | 72px | Full hero with wide filter |

---

## Section 2: "De ce să ne alegi pe noi?"

### Layout
```
┌─────────────────────────────────────────────────────────┐
│                  [Section padding-top: ~80px]            │
│                                                          │
│    [OVERLINE] De ce noi                                  │
│    [H2] De ce să ne alegi pe noi?                        │
│    [Subtitle] Peste 10 ani de experien...                 │
│                                                          │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                   │
│  │ Card │ │ Card │ │ Card │ │ Card │   ← Row 1          │
│  └──────┘ └──────┘ └──────┘ └──────┘                   │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                   │
│  │ Card │ │ Card │ │ Card │ │ Card │   ← Row 2          │
│  └──────┘ └──────┘ └──────┘ └──────┘                   │
└─────────────────────────────────────────────────────────┘
```

### 8 Feature Cards Content
| # | Icon | Title | Body |
|---|---|---|---|
| 1 | `shield-check` | Mașini verificate | Fiecare vehicul trece printr-o inspecție tehnică completă înainte de vânzare |
| 2 | `credit-card` | Finanțare rapidă | Aprobare în 24h. Colaborăm cu principalele bănci din România |
| 3 | `repeat-2` | Buy-back garantat | Îți cumpărăm mașina actuală la un preț corect de piață |
| 4 | `award` | Garanție inclusă | Garanție comercială 12 luni pentru toate vehiculele din stoc |
| 5 | `headphones` | Consultanță gratuită | Echipa noastră te ajută să alegi mașina potrivită nevoilor tale |
| 6 | `file-text` | Acte în regulă | Istoricul complet al vehiculului, RAR și ITP valabil |
| 7 | `car` | Stoc diversificat | Peste 50 de mărci premium disponibile în showroom și online |
| 8 | `map-pin` | Localizare centrală | Showroom în Cluj-Napoca, acces facil și parcare gratuită |

### Feature Card SCSS
```scss
.feature-card {
  padding: var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  transition: border-color var(--dur-normal) var(--ease-out),
              transform var(--dur-normal) var(--ease-spring),
              box-shadow var(--dur-normal) var(--ease-out);

  &:hover {
    border-color: rgba(200, 169, 90, 0.3);
    transform: translateY(-3px);
    box-shadow: var(--shadow-gold-sm);
  }

  &__icon-wrap {
    width: 48px;
    height: 48px;
    border-radius: var(--radius-md);
    background: var(--color-primary-alpha-10);
    border: 1px solid rgba(200, 169, 90, 0.15);
    display: flex;
    align-items: center;
    justify-content: center;

    lucide-icon { color: var(--color-primary); }
  }

  &__title {
    font-family: var(--font-heading);
    font-size: 16px;
    font-weight: 600;
    color: var(--color-text-primary);
  }

  &__body {
    font-size: 14px;
    color: var(--color-text-muted);
    line-height: 1.65;
  }
}
```

### Animation: Scroll-triggered stagger
```typescript
// In home.component.ts — after view init
ScrollTrigger.batch('.feature-card', {
  onEnter: (elements) => {
    gsap.from(elements, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.08,
    });
  },
  once: true,
  start: 'top 85%',
});
```

---

## Section 3: Brand Logos Carousel

### Layout
```
┌─────────────────────────────────────────────────────────┐
│  ─────────────────── divider ────────────────────────   │
│                                                          │
│  [OVERLINE] Mărci disponibile                           │
│                                                          │
│  ← BMW  Audi  Mercedes  Volkswagen  Porsche  Toyota →   │
│  (infinite scroll marquee, auto-play, no controls)       │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Implementation
Use CSS `animation: marquee linear infinite` — no JS dependency for the scroll itself. JS only needed to pause on hover.

```scss
.brands-carousel {
  padding-block: var(--space-12);
  overflow: hidden;
  position: relative;

  // Fade edges
  &::before, &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 120px;
    z-index: 1;
    pointer-events: none;
  }
  &::before {
    left: 0;
    background: linear-gradient(to right, var(--color-bg), transparent);
  }
  &::after {
    right: 0;
    background: linear-gradient(to left, var(--color-bg), transparent);
  }
}

.brands-track {
  display: flex;
  gap: var(--space-12);
  width: max-content;
  animation: marquee 30s linear infinite;

  &:hover { animation-play-state: paused; }
}

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .brands-track { animation: none; }
}

.brand-logo {
  height: 36px;
  width: auto;
  object-fit: contain;
  opacity: 0.45;
  filter: brightness(0) invert(1); // All logos white/monochrome
  transition: opacity var(--dur-fast);
  flex-shrink: 0;

  &:hover { opacity: 0.85; }
}
```

**Angular template:**
```html
<div class="brands-carousel">
  <div class="brands-track">
    <!-- Duplicate logos for seamless loop -->
    <ng-container *ngFor="let repeat of [0,1]">
      <img *ngFor="let brand of brands"
           [src]="'/assets/logos/' + brand.slug + '.svg'"
           [alt]="brand.name + ' logo'"
           class="brand-logo"
           loading="lazy">
    </ng-container>
  </div>
</div>
```

**Brands list (at minimum):** BMW, Audi, Mercedes-Benz, Volkswagen, Porsche, Toyota, Lexus, Range Rover, Volvo, Skoda, Renault, Ford

---

## Section 4: "Adăugate recent"

### Layout
```
┌─────────────────────────────────────────────────────────┐
│                                                          │
│  [OVERLINE] Adăugate recent                             │
│  [H2] Cele mai noi mașini în stoc                       │
│  [Subtitle] Actualizăm stocul săptămânal               │
│                                                          │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐                   │
│  │ CarCard │ │ CarCard │ │ CarCard │                   │
│  └─────────┘ └─────────┘ └─────────┘                   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐                   │
│  │ CarCard │ │ CarCard │ │ CarCard │                   │
│  └─────────┘ └─────────┘ └─────────┘                   │
│                                                          │
│                 [BTN: Vezi toate mașinile →]             │
└─────────────────────────────────────────────────────────┘
```

### Data Source
`GET /api/cars?sort=created_at:desc&limit=6` — 6 most recently added cars.

### Grid
- **Mobile:** 1 column
- **Tablet (768px):** 2 columns
- **Desktop (1024px):** 3 columns

### Animation
```typescript
// Stagger each card as they enter viewport
ScrollTrigger.batch('.recent-cars .car-card', {
  onEnter: elements => gsap.from(elements, {
    opacity: 0, y: 40, duration: 0.55, ease: 'power2.out', stagger: 0.1,
  }),
  once: true,
  start: 'top 90%',
});
```

### CTA
```html
<div class="section-footer">
  <a routerLink="/auto-stoc" class="btn-outline btn--lg">
    <lucide-icon name="arrow-right" />
    Vezi toate mașinile
  </a>
</div>
```
```scss
.section-footer {
  text-align: center;
  margin-top: var(--space-10);
}
```

---

## Component Architecture (Home)

```
HomeComponent
├── NavbarComponent (shared)
├── HeroComponent
│   └── HeroFilterComponent
│       └── (emits FilterDto → navigates to /auto-stoc with queryParams)
├── WhyUsComponent
│   └── FeatureCardComponent × 8
├── BrandsCarouselComponent
├── RecentCarsComponent
│   └── CarCardComponent × 6
└── FooterComponent (shared)
```

### Signals Usage
```typescript
// home.component.ts
export class HomeComponent {
  private carsService = inject(CarsService);

  // Load recent cars
  recentCars = toSignal(this.carsService.getRecent(6), { initialValue: [] });
  loading = computed(() => this.recentCars() === undefined);
}
```

---

## SEO Spec (Home)

```typescript
// home.component.ts — inject SeoService
ngOnInit() {
  this.seoService.set({
    title: 'NextCar Cluj | Mașini Premium de Vânzare în Cluj-Napoca',
    description: 'Stoc de mașini premium verificate în Cluj-Napoca. Finanțare rapidă, garanție inclusă, buy-back garantat. Vizitați showroom-ul nostru sau explorați stocul online.',
    canonical: 'https://nextcarcluj.ro/',
    ogImage: 'https://nextcarcluj.ro/assets/og-home.jpg',
  });
}
```

**JSON-LD (LocalBusiness):**
```json
{
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  "name": "NextCar Cluj",
  "url": "https://nextcarcluj.ro",
  "telephone": "+40-XXX-XXX-XXX",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Cluj-Napoca",
    "addressCountry": "RO"
  },
  "openingHours": "Mo-Fr 09:00-18:00",
  "priceRange": "€€€"
}
```

---

## Loading States

- **Recent Cars:** Show 6 skeleton cards (same dimensions as real cards) while API loads
- **Hero filter dropdowns:** Dropdowns disabled with `disabled` attr until filter options load; spinner icon replaces chevron

```html
<!-- Skeleton card -->
<div class="car-card car-card--skeleton" *ngFor="let i of [1,2,3,4,5,6]">
  <div class="skeleton" style="aspect-ratio:16/9"></div>
  <div style="padding: 20px; display:flex; flex-direction:column; gap:12px">
    <div class="skeleton" style="height:20px; width:70%"></div>
    <div class="skeleton" style="height:28px; width:40%"></div>
    <div class="skeleton" style="height:16px; width:90%"></div>
  </div>
</div>
```

---

## Responsive Behavior Summary

| Section | 375px | 768px | 1024px | 1440px |
|---|---|---|---|---|
| Hero | Centered text, stacked filter | Left-aligned, stacked filter | Left-aligned, inline filter | Full layout |
| Why Us | 1-col cards | 2-col cards | 4-col cards | 4-col cards |
| Brands | Slower marquee | Marquee | Marquee | Marquee |
| Recent | 1-col grid | 2-col grid | 3-col grid | 3-col grid |
| Section padding | 48px | 64px | 80px | 96px |

---

*Page spec v1.0 — NextCar Cluj Home — 2026-05-16*
