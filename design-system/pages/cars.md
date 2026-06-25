# Cars Listing Page — Design & Layout Spec
**Route:** `/auto-stoc` (and price-filtered variants)  
**Component:** `CarsComponent` (`frontend/src/app/pages/cars/`)  
**SSR:** Yes — filter state driven by query params for SSR compatibility  
**Priority:** High — primary inventory discovery page  

---

## Page Overview

The cars listing page is the core inventory view. It displays a sidebar filter panel on the left and a responsive car card grid on the right. The filter drives live API queries via Angular signals. Pagination is numbered (not infinite scroll) for SEO.

**Price-filtered route variants** (reuse the same `CarsComponent` with preset `initialFilter`):
- `/cele-mai-vandute-masini` → `?sort=is_top_seller:desc`
- `/masini-sub-5000-euro` → `?price_to=5000`
- `/masini-sub-10-000-euro` → `?price_to=10000`
- `/masini-sub-15000-euro` → `?price_to=15000`

---

## Full Page Layout

### Desktop (1024px+)
```
┌────────────────────────────────────────────────────────────────┐
│  NAVBAR (fixed)                                                 │
├────────────────────────────────────────────────────────────────┤
│  PAGE HEADER                                                    │
│  Breadcrumb: Acasă > Auto stoc                                  │
│  H1: "Mașini de vânzare în Cluj"         Sort: [Selecteaza ▾]  │
│  Subtitle: "47 mașini disponibile"                              │
├───────────────┬────────────────────────────────────────────────┤
│               │                                                 │
│  FILTER       │  CAR GRID (3 columns)                          │
│  SIDEBAR      │  ┌────┐ ┌────┐ ┌────┐                         │
│  (280px)      │  │    │ │    │ │    │  ← Row 1                │
│               │  └────┘ └────┘ └────┘                         │
│  [Marcă]      │  ┌────┐ ┌────┐ ┌────┐                         │
│  [Model]      │  │    │ │    │ │    │  ← Row 2                │
│  [An]         │  └────┘ └────┘ └────┘                         │
│  [Preț]       │  ┌────┐ ┌────┐ ┌────┐                         │
│  [KM]         │  │    │ │    │ │    │  ← Row 3                │
│  [Combustibil]│  └────┘ └────┘ └────┘                         │
│  [Transmisie] │  ┌────┐ ┌────┐ ┌────┐                         │
│               │  │    │ │    │ │    │  ← Row 4                │
│  [Reset]      │  └────┘ └────┘ └────┘                         │
│               │                                                 │
│               │  [1] [2] [3] ... [n]  (pagination)            │
└───────────────┴────────────────────────────────────────────────┘
```

### Mobile (< 1024px)
```
┌────────────────────────────────────────────────────────┐
│  NAVBAR                                                 │
├────────────────────────────────────────────────────────┤
│  PAGE HEADER                                            │
│  H1: "Mașini de vânzare"                               │
│  "47 disponibile" · [Filtrează ⟳] [Sort ▾]             │
├────────────────────────────────────────────────────────┤
│  ACTIVE FILTER CHIPS (horizontal scroll)               │
│  [BMW ×] [2018-2022 ×] [Reset toate]                   │
├────────────────────────────────────────────────────────┤
│  CAR GRID (2-col or 1-col)                             │
│  ┌─────┐ ┌─────┐                                       │
│  │     │ │     │                                       │
│  └─────┘ └─────┘                                       │
│  ...                                                   │
│  [PAGINATION]                                          │
│                                                        │
│  FILTER DRAWER (slides up from bottom on "Filtrează")  │
└────────────────────────────────────────────────────────┘
```

---

## Page Header Section

```scss
.cars-page-header {
  padding: calc(80px + var(--space-16)) var(--space-container-pad) var(--space-8);
  // 80px = navbar height offset
  background: linear-gradient(to bottom, var(--color-surface) 0%, var(--color-bg) 100%);
  border-bottom: 1px solid var(--color-border);
}

.cars-page-header__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
  margin-bottom: var(--space-4);
}

.cars-page-header__title-group { flex: 1; }

.cars-page-header__breadcrumb {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-bottom: var(--space-3);
  display: flex;
  align-items: center;
  gap: var(--space-2);

  a { color: var(--color-text-muted); transition: color var(--dur-fast); }
  a:hover { color: var(--color-primary); }
  lucide-icon { width: 12px; height: 12px; }
}

.cars-page-header__h1 {
  @include text-h2;
  margin-bottom: var(--space-2);
}

.cars-page-header__count {
  font-size: 14px;
  color: var(--color-text-muted);

  strong { color: var(--color-primary); font-family: var(--font-mono); }
}
```

**Sort dropdown:**
```html
<select class="input-field" style="width:auto; min-width:200px"
        [(ngModel)]="sortValue" (change)="onSortChange()">
  <option value="created_at:desc">Cele mai recente</option>
  <option value="price:asc">Preț: mic → mare</option>
  <option value="price:desc">Preț: mare → mic</option>
  <option value="km:asc">KM: mai puțin</option>
  <option value="year:desc">An: cel mai nou</option>
</select>
```

---

## Filter Sidebar

### Structure
```
┌─────────────────────┐
│  Filtre              │         ← Header
│  ─────────────────  │
│                      │
│  MARCĂ               │         ← Section label
│  [Select ▾]          │         ← Select input
│                      │
│  MODEL               │
│  [Select ▾]          │         ← Disabled until brand selected
│                      │
│  AN FABRICAȚIE        │
│  [De la ▾] [La ▾]   │         ← Dual select (range)
│                      │
│  PREȚ (EUR)          │
│  [De la ____]        │         ← Number input
│  [La    ____]        │
│                      │
│  KILOMETRAJ          │
│  [De la ____]        │
│  [La    ____]        │
│                      │
│  COMBUSTIBIL         │
│  ○ Toate             │         ← Radio group
│  ○ Benzina           │
│  ○ Diesel            │
│  ○ Hibrid            │
│  ○ Electric          │
│  ○ GPL               │
│                      │
│  TRANSMISIE          │
│  ○ Toate             │
│  ○ Automată          │
│  ○ Manuală           │
│                      │
│  ─────────────────  │
│  [Reset filtre]      │
└─────────────────────┘
```

### Filter Sidebar SCSS
```scss
.filter-sidebar {
  width: 280px;
  flex-shrink: 0;
  position: sticky;
  top: calc(80px + var(--space-4)); // below navbar
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  padding: var(--space-5);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-5);

  // Custom scrollbar
  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: var(--color-border-strong); border-radius: 2px; }
}

.filter-sidebar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  h3 {
    font-family: var(--font-heading);
    font-size: 16px;
    font-weight: 600;
    color: var(--color-text-primary);
  }
}

.filter-sidebar__section {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.filter-sidebar__label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

// Radio group
.filter-radio-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.filter-radio {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  cursor: pointer;
  padding: 6px 8px;
  border-radius: var(--radius-sm);
  transition: background var(--dur-fast);

  &:hover { background: var(--color-surface-2); }

  input[type="radio"] {
    appearance: none;
    width: 16px;
    height: 16px;
    border: 1.5px solid var(--color-border-strong);
    border-radius: 50%;
    flex-shrink: 0;
    transition: border-color var(--dur-fast), background var(--dur-fast);
    position: relative;

    &:checked {
      border-color: var(--color-primary);
      background: var(--color-primary-alpha-20);

      &::after {
        content: '';
        position: absolute;
        inset: 3px;
        border-radius: 50%;
        background: var(--color-primary);
      }
    }
  }

  label {
    font-size: 14px;
    color: var(--color-text-secondary);
    cursor: pointer;
  }
}

// Range inputs (price, km)
.filter-range {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2);

  input { @extend .input-field; font-size: 14px; }
}

// Divider between sections
.filter-sidebar__divider {
  height: 1px;
  background: var(--color-border);
}

// Reset button
.filter-reset-btn {
  @extend .btn-ghost;
  width: 100%;
  justify-content: center;
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  &:hover { border-color: var(--color-error); color: var(--color-error); }
}
```

### Filter Animation (GSAP)
When filter results update, cards exit and enter with a quick fade+shift:
```typescript
// On filter change
async applyFilter(filter: FilterDto) {
  // Exit current cards
  await gsap.to('.car-card', { opacity: 0, y: -10, duration: 0.2, stagger: 0.02 }).then();

  // Fetch new data
  this.cars.set(await this.carsService.getFiltered(filter));

  // Enter new cards
  await nextTick(); // wait for Angular CD
  gsap.from('.car-card', { opacity: 0, y: 20, duration: 0.4, stagger: 0.06, ease: 'power2.out' });
}
```

### Mobile Filter Drawer
On mobile (< 1024px), the sidebar becomes a **bottom sheet drawer**:

```scss
.filter-drawer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-height: 85vh;
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
  z-index: var(--z-modal);
  overflow-y: auto;
  padding: var(--space-5);
  transform: translateY(100%);
  transition: transform var(--dur-medium) var(--ease-expo-out);

  &.open {
    transform: translateY(0);
  }

  // Handle bar
  &::before {
    content: '';
    display: block;
    width: 36px;
    height: 4px;
    background: var(--color-border-strong);
    border-radius: var(--radius-full);
    margin: 0 auto var(--space-5);
  }
}

.filter-drawer-backdrop {
  position: fixed;
  inset: 0;
  background: var(--color-overlay);
  z-index: calc(var(--z-modal) - 1);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--dur-normal);

  &.open {
    opacity: 1;
    pointer-events: all;
  }
}
```

---

## Active Filter Chips (Mobile)

Displayed as a horizontal scrollable row below the page header on mobile:
```html
<div class="active-filters" *ngIf="hasActiveFilters">
  <div class="active-filters__scroll">
    <button class="chip active" *ngIf="filter.brand" (click)="clearBrand()">
      {{ filter.brand }}
      <lucide-icon name="x" [size]="12" />
    </button>
    <!-- ... per active filter param -->
    <button class="chip active" (click)="resetAll()">Reset toate</button>
  </div>
</div>
```
```scss
.active-filters {
  padding: var(--space-3) var(--space-container-pad);
  border-bottom: 1px solid var(--color-border);

  @include bp(lg) { display: none; }

  &__scroll {
    display: flex;
    gap: var(--space-2);
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
    &::-webkit-scrollbar { display: none; }
  }
}
```

---

## Car Grid

```scss
.cars-grid-area {
  flex: 1;
  min-width: 0;
}

.cars-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-5);

  @include bp(sm) { grid-template-columns: repeat(2, 1fr); }

  @include bp(lg) {
    // When sidebar present: 2 cols
    grid-template-columns: repeat(2, 1fr);
  }

  @include bp(xl) {
    // Full width with sidebar: 3 cols
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### Empty State
```html
<div class="cars-empty" *ngIf="!loading() && cars().length === 0">
  <lucide-icon name="car" [size]="48" class="cars-empty__icon" />
  <h3 class="cars-empty__title">Nicio mașină găsită</h3>
  <p class="cars-empty__text">Încearcă să ajustezi filtrele de căutare.</p>
  <button class="btn-outline" (click)="resetFilter()">Reset filtre</button>
</div>
```
```scss
.cars-empty {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-20) var(--space-8);
  text-align: center;

  &__icon { color: var(--color-text-disabled); }
  &__title { @include text-h4; }
  &__text { color: var(--color-text-muted); }
}
```

### Loading State (skeleton grid)
Show 12 skeleton cards with same dimensions as real car cards while loading.

---

## Pagination

```html
<nav class="pagination" aria-label="Paginare rezultate">
  <button class="pagination__btn" [disabled]="page() === 1" (click)="goTo(page()-1)">
    <lucide-icon name="chevron-left" />
  </button>

  <ng-container *ngFor="let p of pageNumbers()">
    <span *ngIf="p === '...'" class="pagination__ellipsis">...</span>
    <button *ngIf="p !== '...'"
            class="pagination__btn"
            [class.active]="p === page()"
            (click)="goTo(p)">
      {{ p }}
    </button>
  </ng-container>

  <button class="pagination__btn" [disabled]="page() === totalPages()" (click)="goTo(page()+1)">
    <lucide-icon name="chevron-right" />
  </button>
</nav>
```

```scss
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  margin-top: var(--space-10);
  padding-bottom: var(--space-12);

  &__btn {
    min-width: 36px;
    height: 36px;
    padding: 0 var(--space-3);
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    color: var(--color-text-muted);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all var(--dur-fast);

    &:hover:not(:disabled) {
      border-color: var(--color-primary);
      color: var(--color-primary);
    }

    &.active {
      background: var(--color-primary);
      border-color: var(--color-primary);
      color: #0A0A0C;
      font-weight: 600;
    }

    &:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }
  }

  &__ellipsis {
    color: var(--color-text-muted);
    padding: 0 4px;
  }
}
```

**Pagination logic:** Show max 7 page buttons (current ± 2 + first/last + ellipsis). URL stays in sync: `/auto-stoc?page=2&brand=BMW`.

---

## Angular Component Structure

```
CarsComponent
├── NavbarComponent
├── CarsPageHeaderComponent
│   └── (sort select + count display)
├── ActiveFilterChipsComponent  (mobile only)
├── div.cars-layout
│   ├── FilterSidebarComponent
│   │   ├── FilterSectionComponent × 7
│   │   └── ResetButtonComponent
│   └── div.cars-grid-area
│       ├── CarCardComponent × (up to 12)
│       ├── CarsEmptyComponent
│       ├── CarsSkeletonComponent
│       └── PaginationComponent
├── FilterDrawerComponent  (mobile drawer portal)
└── FooterComponent
```

### Signals Architecture
```typescript
// cars.component.ts
export class CarsComponent {
  private route = inject(ActivatedRoute);
  private carsService = inject(CarsService);

  // Read filter from URL query params (SSR-compatible)
  filterFromUrl = toSignal(
    this.route.queryParams.pipe(
      map(params => this.parseFilter(params))
    )
  );

  // Derived query — triggers API call whenever filter changes
  carsResource = toSignal(
    toObservable(this.filterFromUrl).pipe(
      debounceTime(300),
      switchMap(filter => this.carsService.getFiltered(filter))
    ),
    { initialValue: { cars: [], total: 0 } }
  );

  cars = computed(() => this.carsResource()?.cars ?? []);
  total = computed(() => this.carsResource()?.total ?? 0);
  loading = signal(false);
  page = computed(() => this.filterFromUrl()?.page ?? 1);
  totalPages = computed(() => Math.ceil(this.total() / 12));

  updateFilter(newFilter: Partial<FilterDto>) {
    this.router.navigate([], {
      queryParams: { ...this.filterFromUrl(), ...newFilter, page: 1 },
      queryParamsHandling: 'merge',
    });
  }
}
```

---

## SEO Spec (Cars page)

### Default (no filter active)
```typescript
title: 'Auto Stoc | Mașini de Vânzare Cluj-Napoca — NextCar Cluj'
description: 'Explorează stocul complet de mașini de vânzare în Cluj-Napoca. Filtrează după marcă, preț, an și combustibil. Finanțare disponibilă.'
canonical: 'https://nextcarcluj.ro/auto-stoc'
```

### With active brand filter
```typescript
title: 'BMW de Vânzare Cluj | NextCar Cluj'
description: 'Mașini BMW de vânzare în Cluj-Napoca. ${total} modele disponibile. Prețuri competitive, finanțare rapidă.'
```

### Price-filtered variants
```typescript
// /masini-sub-5000-euro
title: 'Mașini Sub 5000 Euro Cluj | NextCar Cluj'
canonical: 'https://nextcarcluj.ro/masini-sub-5000-euro'
```

---

## Responsive Behavior Summary

| Element | 375px | 768px | 1024px | 1440px |
|---|---|---|---|---|
| Filter | Bottom drawer | Bottom drawer | Sidebar (280px) | Sidebar (280px) |
| Grid | 1 col | 2 col | 2 col | 3 col |
| Active chips | Shown | Shown | Hidden | Hidden |
| Sort dropdown | Full width | Auto width | Auto width | Auto width |
| Pagination | Compact (prev/next + current) | Full | Full | Full |

---

*Page spec v1.0 — NextCar Cluj Cars Listing — 2026-05-16*
