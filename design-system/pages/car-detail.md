# Car Detail Page — Design & Layout Spec
**Route:** `/auto-stoc/:slug`  
**Component:** `CarDetailComponent` (`frontend/src/app/pages/car-detail/`)  
**SSR:** Yes — critical for SEO (each car gets its own indexed page)  
**Priority:** High — highest commercial intent page  

---

## Page Overview

The car detail page converts browsing interest into a contact action. It presents a single car with its full image gallery, complete specifications, pricing information, financing teaser, and a direct contact form. The visual hierarchy leads the user from "see" → "understand specs" → "know the price" → "contact us."

---

## Full Page Layout

### Desktop (1024px+)
```
┌────────────────────────────────────────────────────────────────────┐
│  NAVBAR (fixed, scrolled solid state on this page)                  │
├────────────────────────────────────────────────────────────────────┤
│  BREADCRUMB: Acasă > Auto stoc > BMW X6 M                          │
├─────────────────────────────────┬──────────────────────────────────┤
│                                 │                                   │
│   IMAGE GALLERY (left, ~60%)    │   INFO PANEL (right, ~40%)       │
│                                 │                                   │
│   ┌───────────────────────────┐ │   [Badge: IN STOC]               │
│   │                           │ │   H1: BMW X6 M Competition       │
│   │  MAIN IMAGE (16:9)        │ │   Subtitle: 4.4L V8 · 600 CP    │
│   │  [← prev]      [next →]   │ │                                  │
│   └───────────────────────────┘ │   PRICE BLOCK                    │
│                                 │   € 71.995                        │
│   ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐   │   ~900 EUR/lună · TVA deductibil │
│   │  │ │  │ │  │ │  │ │  │   │                                  │
│   └──┘ └──┘ └──┘ └──┘ └──┘   │   KEY SPECS (inline)             │
│   (thumbnail strip)            │   2020 · 144,336 km · Automată   │
│                                 │                                   │
│   [🔍 Deschide galeria]         │   [BTN: Contacteaza-ne]          │
│                                 │   [BTN: Solicita finanțare]       │
│                                 │                                   │
│                                 │   ── DEALER INFO ──              │
│                                 │   📞 +40 XXX XXX XXX             │
│                                 │   📍 Cluj-Napoca                 │
└─────────────────────────────────┴──────────────────────────────────┘
│                                                                      │
│   SPECS GRID SECTION                                                 │
│   Caracteristici tehnice                                             │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐             │
│   │  An fab  │ │   KM    │ │ Motorizare│ │Combustibil│             │
│   │  2020    │ │144,336  │ │ 4395 cm³  │ │ Benzina  │             │
│   └──────────┘ └──────────┘ └──────────┘ └──────────┘             │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐             │
│   │  Putere  │ │Transmisie│ │   TVA    │ │  Culoare │             │
│   │  600 CP  │ │Automată  │ │Deductibil│ │  Negru   │             │
│   └──────────┘ └──────────┘ └──────────┘ └──────────┘             │
│                                                                      │
│   DESCRIPTION SECTION                                                │
│   [Markdown-rendered description text]                               │
│                                                                      │
│   CONTACT FORM SECTION                                               │
│   Trimite un mesaj                                                   │
│   [Name] [Phone] [Message] [Submit]                                  │
│                                                                      │
│   SIMILAR CARS SECTION                                               │
│   Mașini similare                                                    │
│   ┌──────┐ ┌──────┐ ┌──────┐                                       │
│                                                                      │
└────────────────────────────────────────────────────────────────────┘
```

### Mobile (< 768px)
On mobile, the two-column layout collapses to a single column. Gallery comes first, info panel below, then specs, description, form, similar cars.

---

## Section 1: Breadcrumb

```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li><a routerLink="/">Acasă</a></li>
    <li><lucide-icon name="chevron-right" [size]="12" /></li>
    <li><a routerLink="/auto-stoc">Auto stoc</a></li>
    <li><lucide-icon name="chevron-right" [size]="12" /></li>
    <li aria-current="page">{{ car.brand }} {{ car.model }}</li>
  </ol>
</nav>
```
```scss
.breadcrumb {
  padding: calc(80px + var(--space-4)) var(--space-container-pad) var(--space-3);

  ol {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    list-style: none;
    flex-wrap: wrap;
  }

  li {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    font-size: 13px;
    color: var(--color-text-muted);
  }

  a {
    color: var(--color-text-muted);
    transition: color var(--dur-fast);
    &:hover { color: var(--color-primary); }
  }

  [aria-current="page"] { color: var(--color-text-secondary); }
  lucide-icon { color: var(--color-text-disabled); flex-shrink: 0; }
}
```

---

## Section 2: Image Gallery

### Main Gallery Layout

```scss
.gallery {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);

  @include bp(lg) {
    // 60/40 split handled by parent layout
  }
}

.gallery__main {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--color-surface-2);
  cursor: zoom-in;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform var(--dur-slow) var(--ease-out);
  }

  &:hover img { transform: scale(1.02); }

  // Navigation arrows
  &__prev, &__next {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 40px;
    height: 40px;
    background: rgba(10, 10, 12, 0.7);
    backdrop-filter: blur(8px);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-primary);
    cursor: pointer;
    transition: background var(--dur-fast), border-color var(--dur-fast);
    z-index: 10;

    &:hover {
      background: var(--color-primary-alpha-20);
      border-color: var(--color-primary);
    }
  }

  &__prev { left: var(--space-4); }
  &__next { right: var(--space-4); }

  // Image counter badge
  &__counter {
    position: absolute;
    bottom: var(--space-4);
    right: var(--space-4);
    padding: 4px 10px;
    background: rgba(10, 10, 12, 0.75);
    backdrop-filter: blur(8px);
    border-radius: var(--radius-full);
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--color-text-secondary);
  }

  // Expand/lightbox button
  &__expand {
    position: absolute;
    bottom: var(--space-4);
    left: var(--space-4);
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    background: rgba(10, 10, 12, 0.75);
    backdrop-filter: blur(8px);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--color-text-secondary);
    cursor: pointer;
    transition: border-color var(--dur-fast), color var(--dur-fast);

    &:hover {
      border-color: var(--color-primary);
      color: var(--color-primary);
    }
  }
}

.gallery__thumbs {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--space-2);

  @include bp(md) { grid-template-columns: repeat(6, 1fr); }
}

.gallery__thumb {
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color var(--dur-fast), opacity var(--dur-fast);
  opacity: 0.55;

  &.active {
    border-color: var(--color-primary);
    opacity: 1;
  }

  &:hover { opacity: 0.85; }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
```

### Angular Gallery Component
```typescript
// image-gallery.component.ts
@Component({ selector: 'app-image-gallery' })
export class ImageGalleryComponent {
  @Input({ required: true }) images!: CarImage[];

  activeIndex = signal(0);
  lightboxOpen = signal(false);

  prev() {
    this.activeIndex.update(i => (i - 1 + this.images.length) % this.images.length);
  }

  next() {
    this.activeIndex.update(i => (i + 1) % this.images.length);
  }

  openLightbox(index: number) {
    this.activeIndex.set(index);
    this.lightboxOpen.set(true);
    document.body.style.overflow = 'hidden'; // prevent scroll behind lightbox
  }

  closeLightbox() {
    this.lightboxOpen.set(false);
    document.body.style.overflow = '';
  }

  // Keyboard navigation
  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent) {
    if (!this.lightboxOpen()) return;
    if (e.key === 'ArrowLeft') this.prev();
    if (e.key === 'ArrowRight') this.next();
    if (e.key === 'Escape') this.closeLightbox();
  }
}
```

### Lightbox
```scss
.lightbox {
  position: fixed;
  inset: 0;
  z-index: var(--z-lightbox);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);

  &__backdrop {
    position: absolute;
    inset: 0;
    background: var(--color-overlay);
    backdrop-filter: blur(12px);
    cursor: pointer;
  }

  &__content {
    position: relative;
    z-index: 1;
    width: min(100%, 1200px);
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  &__main {
    aspect-ratio: 16 / 9;
    border-radius: var(--radius-xl);
    overflow: hidden;
    box-shadow: var(--shadow-xl);

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: var(--color-surface);
    }
  }

  &__close {
    position: absolute;
    top: var(--space-4);
    right: var(--space-4);
    width: 40px;
    height: 40px;
    background: var(--color-surface-2);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 2;
    transition: border-color var(--dur-fast), background var(--dur-fast);

    &:hover { border-color: var(--color-error); color: var(--color-error); }
  }

  &__counter {
    text-align: center;
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--color-text-muted);
  }
}
```

**Lightbox GSAP open/close:**
```typescript
openLightboxAnimation() {
  gsap.from('.lightbox__content', {
    scale: 0.88,
    opacity: 0,
    duration: 0.35,
    ease: 'power3.out',
  });
  gsap.from('.lightbox__backdrop', { opacity: 0, duration: 0.25 });
}

closeLightboxAnimation(onComplete: () => void) {
  gsap.to('.lightbox__content', {
    scale: 0.92,
    opacity: 0,
    duration: 0.25,
    ease: 'power2.in',
    onComplete,
  });
}
```

---

## Section 3: Car Info Panel

```scss
.car-info-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  padding: var(--space-2) 0;

  @include bp(lg) {
    position: sticky;
    top: calc(80px + var(--space-4));
    max-height: calc(100vh - 120px);
    overflow-y: auto;
    padding-right: var(--space-2);
  }
}

.car-info-panel__status {
  display: flex;
  gap: var(--space-2);
}

.car-info-panel__title {
  font-family: var(--font-heading);
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.2;
  letter-spacing: -0.015em;
}

.car-info-panel__subtitle {
  font-size: 15px;
  color: var(--color-text-muted);
  margin-top: var(--space-1);
}
```

### Price Block
```scss
.price-block {
  padding: var(--space-5);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.price-block__main {
  font-family: var(--font-mono);
  font-size: 36px;
  font-weight: 600;
  color: var(--color-text-primary);
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.price-block__currency {
  font-size: 20px;
  color: var(--color-primary);
  margin-right: 4px;
}

.price-block__monthly {
  margin-top: var(--space-2);
  font-family: var(--font-mono);
  font-size: 14px;
  color: var(--color-text-muted);

  strong {
    color: var(--color-text-secondary);
    font-weight: 500;
  }
}

.price-block__tva {
  margin-top: var(--space-2);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  background: var(--color-accent-bg);
  color: var(--color-accent);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border-radius: var(--radius-full);
  border: 1px solid rgba(232, 244, 253, 0.15);
}
```

### Key Specs (inline row)
```html
<div class="car-info-panel__key-specs">
  <div class="key-spec">
    <lucide-icon name="calendar" [size]="16" />
    <span>{{ car.year }}</span>
  </div>
  <span class="key-spec-sep">·</span>
  <div class="key-spec">
    <lucide-icon name="gauge" [size]="16" />
    <span>{{ car.km | number:'1.0-0' }} km</span>
  </div>
  <span class="key-spec-sep">·</span>
  <div class="key-spec">
    <lucide-icon name="settings-2" [size]="16" />
    <span>{{ car.transmission }}</span>
  </div>
</div>
```
```scss
.car-info-panel__key-specs {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
  font-size: 14px;
  color: var(--color-text-secondary);
}

.key-spec {
  display: flex;
  align-items: center;
  gap: 6px;
  lucide-icon { color: var(--color-text-muted); }
}

.key-spec-sep { color: var(--color-border-strong); }
```

### CTA Buttons
```html
<div class="car-info-panel__ctas">
  <a href="#contact-form" class="btn-primary btn--lg" style="width:100%; justify-content:center;">
    <lucide-icon name="phone" />
    Contacteaza-ne
  </a>
  <a href="/finantare" class="btn-outline btn--lg" style="width:100%; justify-content:center;">
    <lucide-icon name="credit-card" />
    Solicita finantare
  </a>
</div>
```
```scss
.car-info-panel__ctas {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
```

### Dealer Contact Info
```html
<div class="car-info-panel__contact-info">
  <a href="tel:+40XXXXXXXXX" class="contact-info-link">
    <div class="contact-info-link__icon"><lucide-icon name="phone" [size]="18" /></div>
    <div>
      <div class="contact-info-link__label">Telefon</div>
      <div class="contact-info-link__value">+40 XXX XXX XXX</div>
    </div>
  </a>
  <div class="contact-info-link">
    <div class="contact-info-link__icon"><lucide-icon name="map-pin" [size]="18" /></div>
    <div>
      <div class="contact-info-link__label">Locatie</div>
      <div class="contact-info-link__value">Cluj-Napoca, Romania</div>
    </div>
  </div>
</div>
```
```scss
.car-info-panel__contact-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.contact-info-link {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  text-decoration: none;
  transition: border-color var(--dur-fast);

  &[href]:hover { border-color: var(--color-primary); }

  &__icon {
    width: 36px;
    height: 36px;
    border-radius: var(--radius-md);
    background: var(--color-primary-alpha-10);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--color-primary);
  }

  &__label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-muted);
  }

  &__value {
    font-size: 14px;
    font-weight: 500;
    color: var(--color-text-primary);
    margin-top: 2px;
  }
}
```

---

## Section 4: Specs Grid

```html
<section class="specs-section container">
  <div class="section-header" style="text-align:left; margin-bottom:var(--space-6)">
    <span class="overline">Caracteristici</span>
    <h2 class="section-title" style="font-size:28px">Specificatii tehnice</h2>
  </div>

  <div class="specs-grid">
    <div class="spec-cell" *ngFor="let spec of carSpecs()">
      <lucide-icon [name]="spec.icon" [size]="20" class="spec-cell__icon" />
      <div class="spec-cell__label">{{ spec.label }}</div>
      <div class="spec-cell__value">{{ spec.value }}</div>
    </div>
  </div>
</section>
```

```scss
.specs-section {
  padding-block: var(--space-12);
  border-top: 1px solid var(--color-border);
}

.specs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);

  @include bp(md) { grid-template-columns: repeat(4, 1fr); }
}

.spec-cell {
  padding: var(--space-4) var(--space-5);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  transition: border-color var(--dur-fast);

  &:hover { border-color: var(--color-border-strong); }

  &__icon { color: var(--color-primary); }

  &__label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-muted);
  }

  &__value {
    font-family: var(--font-mono);
    font-size: 16px;
    font-weight: 500;
    color: var(--color-text-primary);
  }
}
```

### Spec Cells Content
```typescript
// Computed in car-detail.component.ts
carSpecs = computed(() => {
  const car = this.car();
  if (!car) return [];
  return [
    { icon: 'calendar',    label: 'An fabricatie',  value: car.year.toString() },
    { icon: 'gauge',       label: 'Kilometraj',     value: `${car.km.toLocaleString('ro-RO')} km` },
    { icon: 'fuel',        label: 'Combustibil',    value: car.fuelType },
    { icon: 'settings-2',  label: 'Transmisie',     value: car.transmission },
    { icon: 'engine',      label: 'Motorizare',     value: `${car.engineCm3?.toLocaleString()} cm³` },
    { icon: 'zap',         label: 'Putere',         value: `${car.horsepower} CP` },
    { icon: 'receipt',     label: 'TVA',            value: car.tvaType },
    { icon: 'car',         label: 'Marca',          value: car.brand },
  ];
});
```

---

## Section 5: Description

```html
<section class="description-section container">
  <div class="divider--gold"></div>
  <div class="description-section__header">
    <span class="overline">Despre aceasta masina</span>
    <h2 style="font-size:28px; font-family:var(--font-heading); font-weight:700">
      Descriere completa
    </h2>
  </div>
  <div class="description-body" [innerHTML]="car().description | safeHtml">
  </div>
</section>
```
```scss
.description-section {
  padding-block: var(--space-10);
}

.description-body {
  font-size: 16px;
  line-height: 1.75;
  color: var(--color-text-secondary);
  max-width: 800px;

  p { margin-bottom: var(--space-4); }
  strong { color: var(--color-text-primary); font-weight: 600; }
  ul { padding-left: var(--space-5); }
  li { margin-bottom: var(--space-2); }
}
```

---

## Section 6: Contact Form

```html
<section class="contact-form-section container" id="contact-form">
  <div class="contact-form-section__inner">
    <div class="contact-form-section__header">
      <span class="overline">Interesat?</span>
      <h2 class="section-title">Trimite un mesaj</h2>
      <p class="section-subtitle">Te contactăm în cel mult 2 ore.</p>
    </div>

    <form [formGroup]="contactForm" (ngSubmit)="submitContact()">
      <div class="form-grid">
        <div class="form-field">
          <label class="input-label">Nume complet *</label>
          <input class="input-field" formControlName="name"
                 placeholder="Ion Popescu"
                 [class.error]="isInvalid('name')">
          <span class="input-error-msg" *ngIf="isInvalid('name')">
            Numele este obligatoriu.
          </span>
        </div>

        <div class="form-field">
          <label class="input-label">Telefon *</label>
          <input class="input-field" formControlName="phone" type="tel"
                 placeholder="+40 7XX XXX XXX"
                 [class.error]="isInvalid('phone')">
          <span class="input-error-msg" *ngIf="isInvalid('phone')">
            Numarul de telefon este obligatoriu.
          </span>
        </div>

        <div class="form-field form-field--full">
          <label class="input-label">Mesaj</label>
          <textarea class="input-field" formControlName="message" rows="4"
                    placeholder="Sunt interesat de acest vehicul. Va rog sa ma contactati."></textarea>
        </div>
      </div>

      <!-- Hidden: car reference -->
      <input type="hidden" formControlName="carSlug">
      <input type="hidden" formControlName="carName">

      <div class="form-submit-row">
        <p class="form-privacy">Datele tale nu vor fi partajate cu terți.</p>
        <button type="submit" class="btn-primary btn--lg" [disabled]="submitting()">
          <lucide-icon name="send" *ngIf="!submitting()" />
          <span *ngIf="!submitting()">Trimite mesajul</span>
          <span *ngIf="submitting()">Se trimite...</span>
        </button>
      </div>

      <!-- Success state -->
      <div class="form-success" *ngIf="submitted()">
        <lucide-icon name="check-circle" [size]="24" />
        <p>Mesajul a fost trimis! Te vom contacta în curând.</p>
      </div>
    </form>
  </div>
</section>
```

```scss
.contact-form-section {
  padding-block: var(--space-12);
  border-top: 1px solid var(--color-border);
}

.contact-form-section__inner {
  max-width: 700px;
  margin: 0 auto;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
  margin-top: var(--space-8);

  @include bp(md) { grid-template-columns: repeat(2, 1fr); }
}

.form-field {
  display: flex;
  flex-direction: column;

  &--full {
    @include bp(md) { grid-column: 1 / -1; }
  }
}

.form-submit-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-6);
  flex-wrap: wrap;
}

.form-privacy {
  font-size: 12px;
  color: var(--color-text-muted);
}

.form-success {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-5);
  padding: var(--space-4) var(--space-5);
  background: var(--color-success-bg);
  border: 1px solid rgba(34, 197, 94, 0.25);
  border-radius: var(--radius-lg);
  color: var(--color-success);

  p { font-size: 15px; font-weight: 500; }
}
```

### Form Submission
```typescript
// car-detail.component.ts
async submitContact() {
  if (this.contactForm.invalid) {
    this.contactForm.markAllAsTouched();
    return;
  }

  this.submitting.set(true);

  try {
    await firstValueFrom(
      this.http.post('/api/contact', {
        ...this.contactForm.value,
        subject: `Interes auto: ${this.car()?.brand} ${this.car()?.model}`,
      })
    );
    this.submitted.set(true);
    this.contactForm.reset();
  } catch {
    // show error toast
  } finally {
    this.submitting.set(false);
  }
}
```

---

## Section 7: Similar Cars

```html
<section class="similar-cars-section container">
  <div class="section-header">
    <span class="overline">Descopera mai mult</span>
    <h2 class="section-title">Masini similare</h2>
  </div>

  <div class="similar-cars-grid">
    <app-car-card *ngFor="let car of similarCars()" [car]="car" />
  </div>
</section>
```

```scss
.similar-cars-section { padding-block: var(--space-12); }

.similar-cars-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);

  @include bp(md) { grid-template-columns: repeat(2, 1fr); }
  @include bp(xl) { grid-template-columns: repeat(3, 1fr); }
}
```

**Similar cars logic:** `GET /api/cars?brand={car.brand}&exclude={car.id}&limit=3` — same brand first, then fallback to same fuel type if less than 3 results.

---

## Two-Column Page Layout

```scss
// car-detail.component.scss
.car-detail-layout {
  .container {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-8);
    padding-top: var(--space-4);

    @include bp(lg) {
      grid-template-columns: 1fr 380px;
      align-items: start;
      gap: var(--space-10);
    }

    @include bp(xl) {
      grid-template-columns: 1fr 420px;
    }
  }
}
```

---

## Component Architecture

```
CarDetailComponent
├── NavbarComponent
├── BreadcrumbComponent
├── div.car-detail-layout
│   ├── ImageGalleryComponent
│   │   └── LightboxComponent (portal/overlay)
│   └── CarInfoPanelComponent
│       ├── BadgeComponent (In stoc)
│       ├── PriceBlockComponent
│       └── DealerContactComponent
├── SpecsGridComponent
├── DescriptionSectionComponent
├── ContactFormComponent
├── SimilarCarsComponent
│   └── CarCardComponent × 3
└── FooterComponent
```

### Data Loading (SSR)
```typescript
// car-detail.component.ts
export class CarDetailComponent {
  private route = inject(ActivatedRoute);
  private carsService = inject(CarsService);

  // Loaded via resolver for SSR
  car: Car = inject(CAR_DETAIL_TOKEN);  // provided by route resolver

  similarCars = toSignal(
    this.carsService.getSimilar(this.car.id, this.car.brand, 3),
    { initialValue: [] }
  );
}

// car-detail.resolver.ts
export const carDetailResolver: ResolveFn<Car> = (route) => {
  const slug = route.paramMap.get('slug')!;
  return inject(CarsService).getBySlug(slug);
};
```

---

## SEO Spec (Car Detail)

```typescript
ngOnInit() {
  const car = this.car;
  this.seoService.set({
    title: `${car.brand} ${car.model} — ${car.year} — €${car.price.toLocaleString('ro-RO')} | NextCar Cluj`,
    description: `${car.brand} ${car.model} an ${car.year}, ${car.km.toLocaleString()} km, ${car.fuelType}, ${car.transmission}. Pret: €${car.price.toLocaleString('ro-RO')}. Disponibil in Cluj-Napoca.`,
    canonical: `https://nextcarcluj.ro/auto-stoc/${car.slug}`,
    ogImage: firstImageUrl,
    ogType: 'product',
  });
}
```

**JSON-LD (Product schema):**
```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "BMW X6 M Competition",
  "description": "BMW X6 M an 2020...",
  "brand": { "@type": "Brand", "name": "BMW" },
  "image": ["https://nextcarcluj.ro/uploads/cars/bmw-x6-m/1.webp"],
  "offers": {
    "@type": "Offer",
    "price": "71995",
    "priceCurrency": "EUR",
    "availability": "https://schema.org/InStock",
    "seller": { "@type": "Organization", "name": "NextCar Cluj" }
  },
  "vehicleModelDate": "2020",
  "mileageFromOdometer": {
    "@type": "QuantitativeValue",
    "value": 144336,
    "unitCode": "KMT"
  }
}
```

---

## 404 / Car Not Found State

```html
<div class="car-not-found" *ngIf="carNotFound()">
  <lucide-icon name="car" [size]="64" />
  <h1>Aceasta masina nu mai este disponibila</h1>
  <p>Vehiculul cautat a fost vandut sau nu exista.</p>
  <a routerLink="/auto-stoc" class="btn-primary btn--lg">
    Vezi toate masinile disponibile
  </a>
</div>
```

---

## Responsive Behavior Summary

| Element | 375px | 768px | 1024px | 1440px |
|---|---|---|---|---|
| Gallery + Info panel | Stacked (gallery first) | Stacked | 60/40 side-by-side | 60/40 side-by-side |
| Thumbnails | 4 across | 6 across | 5 across | 6 across |
| Specs grid | 2 col | 4 col | 4 col | 4 col |
| Contact form | 1 col | 2 col | 2 col | 2 col |
| Similar cars | 1 col | 2 col | 3 col | 3 col |
| Info panel sticky | No | No | Yes (top:80px) | Yes |

---

*Page spec v1.0 — NextCar Cluj Car Detail — 2026-05-16*
