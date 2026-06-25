# Admin Panel — Design & Layout Spec
**Routes:**
- `/admin-[SLUG]` — Login page
- `/admin-[SLUG]/dashboard` — Dashboard (car table)
- `/admin-[SLUG]/cars/new` — Add car form
- `/admin-[SLUG]/cars/:id` — Edit car form

**Components:** `AdminLoginComponent`, `AdminDashboardComponent`, `AdminCarFormComponent`  
**SSR:** NO — `{ runGuardsAndResolvers: 'always', data: { ssr: false } }` — admin is client-only  
**Security:** JWT token in localStorage; admin route guard; secret URL slug  
**Style:** Functional first, consistent with main design system — but simpler, no animation overhead  

---

## Admin Design Principles

1. **Security through obscurity** — the URL slug is the first layer; show nothing until authenticated.
2. **Functional over decorative** — admin users are staff. Skip animations that slow down workflow.
3. **Reuse design tokens** — same dark theme, same colors, same spacing. Staff should feel continuity.
4. **Destructive actions behind confirmation** — Delete requires a modal confirm, never a single click.
5. **Optimistic UI where safe** — toggling `is_featured` can be instant; delete must be confirmed.

---

## Page 1: Admin Login (`/admin-[SLUG]`)

### Layout
```
┌─────────────────────────────────────────────────────┐
│                                                      │
│               [NextCar logo or wordmark]              │
│                                                      │
│    ┌─────────────────────────────────────────┐       │
│    │                                         │       │
│    │          Acces administrator            │       │
│    │    ─────────────────────────────        │       │
│    │                                         │       │
│    │    PAROLA                               │       │
│    │    [••••••••••••••••] [👁]              │       │
│    │                                         │       │
│    │    [BTN: Intră în panou]                │       │
│    │                                         │       │
│    │    [Error: Parola incorecta] ← if error │       │
│    │                                         │       │
│    └─────────────────────────────────────────┘       │
│                                                      │
│          nextcarcluj.ro — Panou de administrare       │
└─────────────────────────────────────────────────────┘
```

### Dimensions
- Page: Full viewport, `background: var(--color-bg)`
- Card: `max-width: 400px`, centered horizontally and vertically
- Card background: `var(--color-surface)`, `border: 1px solid var(--color-border)`, `border-radius: var(--radius-xl)`, `padding: var(--space-8)`

### SCSS
```scss
// admin-login.component.scss
.admin-login-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-6);
  background: var(--color-bg);
}

.admin-login-card {
  width: 100%;
  max-width: 400px;
  padding: var(--space-8);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
}

.admin-login-card__logo {
  text-align: center;
  margin-bottom: var(--space-6);

  img, svg { height: 36px; }
}

.admin-login-card__title {
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 600;
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: var(--space-6);
}

.admin-login-card__divider {
  height: 1px;
  background: var(--color-border);
  margin-bottom: var(--space-6);
}

.admin-login-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

// Password input with show/hide toggle
.password-input-wrap {
  position: relative;

  input { padding-right: 44px; }

  &__toggle {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    color: var(--color-text-muted);
    display: flex;
    align-items: center;
    padding: 4px;
    border-radius: var(--radius-sm);
    transition: color var(--dur-fast);

    &:hover { color: var(--color-text-primary); }
  }
}

.admin-login-error {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  background: var(--color-error-bg);
  border: 1px solid rgba(239, 68, 68, 0.25);
  border-radius: var(--radius-md);
  color: var(--color-error);
  font-size: 14px;
}

.admin-login-footer {
  margin-top: var(--space-6);
  text-align: center;
  font-size: 12px;
  color: var(--color-text-disabled);
}
```

### TypeScript
```typescript
// admin-login.component.ts
@Component({ selector: 'app-admin-login' })
export class AdminLoginComponent {
  private authService = inject(AdminAuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  passwordVisible = signal(false);
  loading = signal(false);
  errorMsg = signal('');

  form = new FormGroup({
    password: new FormControl('', [Validators.required]),
  });

  async submit() {
    if (this.form.invalid) return;

    this.loading.set(true);
    this.errorMsg.set('');

    try {
      await firstValueFrom(
        this.authService.login(this.form.value.password!)
      );
      const slug = this.route.snapshot.paramMap.get('slug');
      this.router.navigate([`/admin-${slug}/dashboard`]);
    } catch {
      this.errorMsg.set('Parolă incorectă. Încearcă din nou.');
    } finally {
      this.loading.set(false);
    }
  }
}
```

### HTML
```html
<div class="admin-login-page">
  <div class="admin-login-card">
    <div class="admin-login-card__logo">
      <!-- Logo SVG or text -->
      <span style="font-family:var(--font-heading); font-size:24px; font-weight:800; color:var(--color-primary)">
        NextCar
      </span>
    </div>

    <h1 class="admin-login-card__title">Acces administrator</h1>
    <div class="admin-login-card__divider"></div>

    <form class="admin-login-form" [formGroup]="form" (ngSubmit)="submit()">
      <div class="form-field">
        <label class="input-label">Parola</label>
        <div class="password-input-wrap">
          <input class="input-field"
                 [type]="passwordVisible() ? 'text' : 'password'"
                 formControlName="password"
                 placeholder="Introdu parola"
                 autocomplete="current-password">
          <button type="button"
                  class="password-input-wrap__toggle"
                  (click)="passwordVisible.update(v => !v)"
                  [attr.aria-label]="passwordVisible() ? 'Ascunde parola' : 'Arata parola'">
            <lucide-icon [name]="passwordVisible() ? 'eye-off' : 'eye'" [size]="16" />
          </button>
        </div>
      </div>

      <div class="admin-login-error" *ngIf="errorMsg()">
        <lucide-icon name="alert-circle" [size]="16" />
        {{ errorMsg() }}
      </div>

      <button type="submit" class="btn-primary btn--lg"
              style="width:100%; justify-content:center"
              [disabled]="loading()">
        <span *ngIf="!loading()">Intra in panou</span>
        <span *ngIf="loading()">Se verifica...</span>
      </button>
    </form>

    <p class="admin-login-footer">nextcarcluj.ro — Panou de administrare</p>
  </div>
</div>
```

---

## Admin Layout Shell (Dashboard + Form pages)

Shared layout for all authenticated admin pages:

```
┌─────────────────────────────────────────────────────────────────┐
│  ADMIN TOPBAR                                                    │
│  [NextCar] · Admin Panel         [Masini (47)]    [Iesi ↗]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  PAGE CONTENT (router-outlet)                                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

```scss
// admin-layout.component.scss
.admin-topbar {
  position: sticky;
  top: 0;
  height: 60px;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-6);
  z-index: var(--z-navbar);

  &__brand {
    font-family: var(--font-heading);
    font-size: 18px;
    font-weight: 700;
    color: var(--color-text-primary);

    span { color: var(--color-primary); }
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: var(--space-4);
  }

  &__nav-link {
    font-size: 14px;
    font-weight: 500;
    color: var(--color-text-muted);
    padding: 6px 12px;
    border-radius: var(--radius-md);
    transition: color var(--dur-fast), background var(--dur-fast);
    display: flex;
    align-items: center;
    gap: var(--space-2);

    &:hover { color: var(--color-text-primary); background: var(--color-surface-2); }
    &.active { color: var(--color-primary); background: var(--color-primary-alpha-10); }
  }

  &__logout {
    @extend .btn-ghost;
    color: var(--color-text-muted);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    font-size: 13px;

    &:hover { border-color: var(--color-error); color: var(--color-error); }
  }
}

.admin-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: var(--space-8) var(--space-6);
}
```

---

## Page 2: Admin Dashboard (`/admin-[SLUG]/dashboard`)

### Layout
```
┌──────────────────────────────────────────────────────────────────┐
│  TOPBAR                                                           │
├──────────────────────────────────────────────────────────────────┤
│  Dashboard                                                        │
│                                                                   │
│  STATS ROW                                                        │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌───────────┐ │
│  │ Total masini│ │  In evidenta│ │ Top Sellers │ │ Adaugate  │ │
│  │     47      │ │      8      │ │      5      │ │ azi: 2    │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └───────────┘ │
│                                                                   │
│  ACTIONS BAR                                                      │
│  [Search: ________________] [Filtru ▾] [+ Adauga masina]         │
│                                                                   │
│  TABLE                                                            │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │ # │ Marca  │ Model      │ An   │ Pret   │ Status │ Actiuni│    │
│  ├──────────────────────────────────────────────────────────┤    │
│  │ 1 │ BMW    │ X6 M Comp  │ 2020 │ €71,995│ [★] [👁]│ [✎][🗑]│    │
│  │ 2 │ Audi   │ A6 3.0 TDI │ 2019 │ €32,500│ [☆] [👁]│ [✎][🗑]│    │
│  │ ...                                                        │   │
│  └──────────────────────────────────────────────────────────┘    │
│                                                                   │
│  [◀] [1] [2] [3] [▶]   Pagina 1 din 4 · 47 masini               │
└──────────────────────────────────────────────────────────────────┘
```

### Stats Cards
```html
<div class="admin-stats">
  <div class="stat-card" *ngFor="let stat of stats()">
    <div class="stat-card__icon">
      <lucide-icon [name]="stat.icon" [size]="20" />
    </div>
    <div class="stat-card__value">{{ stat.value }}</div>
    <div class="stat-card__label">{{ stat.label }}</div>
  </div>
</div>
```
```scss
.admin-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-6);

  @include bp(md) { grid-template-columns: repeat(4, 1fr); }
}

.stat-card {
  padding: var(--space-5);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);

  &__icon {
    color: var(--color-primary);
    margin-bottom: var(--space-3);
  }

  &__value {
    font-family: var(--font-mono);
    font-size: 28px;
    font-weight: 600;
    color: var(--color-text-primary);
    line-height: 1;
  }

  &__label {
    font-size: 13px;
    color: var(--color-text-muted);
    margin-top: var(--space-1);
  }
}
```

### Actions Bar
```html
<div class="admin-actions-bar">
  <div class="admin-search-wrap">
    <lucide-icon name="search" [size]="16" class="admin-search-wrap__icon" />
    <input class="input-field admin-search-input"
           placeholder="Cauta dupa marca, model..."
           [(ngModel)]="searchQuery"
           (input)="onSearch()">
  </div>

  <div class="admin-actions-bar__right">
    <select class="input-field" [(ngModel)]="filterStatus" (change)="onFilterChange()"
            style="width:auto">
      <option value="">Toate</option>
      <option value="featured">In evidenta</option>
      <option value="top_seller">Top Seller</option>
    </select>

    <a [routerLink]="adminCarNewRoute()" class="btn-primary">
      <lucide-icon name="plus" />
      Adauga masina
    </a>
  </div>
</div>
```
```scss
.admin-actions-bar {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-5);
  flex-wrap: wrap;

  &__right {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    margin-left: auto;
  }
}

.admin-search-wrap {
  position: relative;
  flex: 1;
  min-width: 200px;
  max-width: 360px;

  &__icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--color-text-muted);
    pointer-events: none;
  }

  .admin-search-input { padding-left: 36px; }
}
```

### Car Table
```html
<div class="admin-table-wrap">
  <table class="admin-table">
    <thead>
      <tr>
        <th style="width:48px">#</th>
        <th>Masina</th>
        <th>An</th>
        <th>Pret</th>
        <th>Combustibil</th>
        <th style="width:100px">Status</th>
        <th style="width:120px; text-align:right">Actiuni</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let car of cars(); let i = index" class="admin-table__row">
        <td class="admin-table__num">{{ (page()-1)*pageSize + i + 1 }}</td>

        <td class="admin-table__car">
          <img [src]="car.coverImage" [alt]="car.brand + ' ' + car.model"
               class="admin-table__thumb">
          <div>
            <div class="admin-table__name">{{ car.brand }} {{ car.model }}</div>
            <div class="admin-table__km">{{ car.km | number:'1.0-0' }} km</div>
          </div>
        </td>

        <td>{{ car.year }}</td>

        <td>
          <span class="admin-table__price">
            €{{ car.price | number:'1.0-0' }}
          </span>
        </td>

        <td>{{ car.fuelType }}</td>

        <td>
          <div class="admin-table__toggles">
            <!-- Featured toggle -->
            <button class="admin-toggle-btn"
                    [class.active]="car.isFeatured"
                    [attr.aria-label]="car.isFeatured ? 'Elimina din evidenta' : 'Pune in evidenta'"
                    (click)="toggleFeatured(car)"
                    title="Evidenta (apare pe homepage)">
              <lucide-icon name="star" [size]="14" />
            </button>
            <!-- Top seller toggle -->
            <button class="admin-toggle-btn"
                    [class.active]="car.isTopSeller"
                    [attr.aria-label]="car.isTopSeller ? 'Scoate din top' : 'Marcheaza top seller'"
                    (click)="toggleTopSeller(car)"
                    title="Top Seller">
              <lucide-icon name="trending-up" [size]="14" />
            </button>
          </div>
        </td>

        <td>
          <div class="admin-table__actions">
            <a [href]="'/auto-stoc/' + car.slug" target="_blank"
               class="admin-action-btn" title="Vezi pe site">
              <lucide-icon name="eye" [size]="15" />
            </a>
            <button class="admin-action-btn admin-action-btn--edit"
                    [routerLink]="adminCarEditRoute(car.id)"
                    title="Editeaza">
              <lucide-icon name="pencil" [size]="15" />
            </button>
            <button class="admin-action-btn admin-action-btn--delete"
                    (click)="confirmDelete(car)"
                    title="Sterge">
              <lucide-icon name="trash-2" [size]="15" />
            </button>
          </div>
        </td>
      </tr>

      <!-- Empty state -->
      <tr *ngIf="!loading() && cars().length === 0">
        <td colspan="7">
          <div class="admin-table__empty">
            <lucide-icon name="car" [size]="32" />
            <p>Nu exista masini. <a [routerLink]="adminCarNewRoute()">Adauga prima masina</a>.</p>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

```scss
.admin-table-wrap {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  overflow: hidden;
  overflow-x: auto;
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 700px;

  thead tr {
    border-bottom: 1px solid var(--color-border);
    background: var(--color-surface-2);
  }

  th {
    padding: 12px 16px;
    text-align: left;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-muted);
    white-space: nowrap;
  }

  td {
    padding: 12px 16px;
    font-size: 14px;
    color: var(--color-text-secondary);
    vertical-align: middle;
    border-bottom: 1px solid var(--color-border);
  }

  &__row {
    transition: background var(--dur-instant);
    &:hover { background: var(--color-surface-2); }
    &:last-child td { border-bottom: none; }
  }

  &__thumb {
    width: 56px;
    height: 36px;
    object-fit: cover;
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-border);
    flex-shrink: 0;
  }

  &__car {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  &__name {
    font-weight: 600;
    color: var(--color-text-primary);
    font-size: 14px;
  }

  &__km {
    font-size: 12px;
    color: var(--color-text-muted);
    font-family: var(--font-mono);
  }

  &__price {
    font-family: var(--font-mono);
    font-weight: 600;
    color: var(--color-text-primary);
  }

  &__toggles {
    display: flex;
    gap: var(--space-2);
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: var(--space-1);
    justify-content: flex-end;
  }

  &__empty {
    padding: var(--space-12);
    text-align: center;
    color: var(--color-text-muted);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-3);

    a { color: var(--color-primary); }
  }

  &__num { color: var(--color-text-disabled); font-size: 13px; }
}

// Toggle button (star/trending-up)
.admin-toggle-btn {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--color-text-muted);
  transition: all var(--dur-fast);

  &:hover { border-color: var(--color-primary); color: var(--color-primary); }
  &.active { background: var(--color-primary-alpha-10); border-color: var(--color-primary); color: var(--color-primary); }
}

// Action buttons (eye, edit, delete)
.admin-action-btn {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--color-text-muted);
  transition: all var(--dur-fast);
  text-decoration: none;

  &:hover { border-color: var(--color-border-strong); color: var(--color-text-primary); }

  &--edit:hover { border-color: var(--color-primary); color: var(--color-primary); }
  &--delete:hover { border-color: var(--color-error); color: var(--color-error); }
}
```

### Delete Confirm Modal
```html
<div class="admin-modal-backdrop" *ngIf="deleteTarget()" (click)="cancelDelete()">
  <div class="admin-modal" role="dialog" aria-modal="true"
       aria-labelledby="delete-modal-title"
       (click)="$event.stopPropagation()">
    <div class="admin-modal__icon admin-modal__icon--danger">
      <lucide-icon name="trash-2" [size]="24" />
    </div>

    <h3 id="delete-modal-title" class="admin-modal__title">Confirma stergerea</h3>

    <p class="admin-modal__text">
      Esti sigur ca vrei sa stergi
      <strong>{{ deleteTarget()?.brand }} {{ deleteTarget()?.model }}</strong>?
      Aceasta actiune nu poate fi anulata.
    </p>

    <div class="admin-modal__actions">
      <button class="btn-ghost" (click)="cancelDelete()">Anuleaza</button>
      <button class="btn-danger" (click)="confirmDeleteAction()" [disabled]="deleting()">
        {{ deleting() ? 'Se sterge...' : 'Da, sterge' }}
      </button>
    </div>
  </div>
</div>
```
```scss
.admin-modal-backdrop {
  position: fixed;
  inset: 0;
  background: var(--color-overlay);
  backdrop-filter: blur(8px);
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.admin-modal {
  width: 100%;
  max-width: 420px;
  padding: var(--space-8);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);

  &__icon {
    width: 48px;
    height: 48px;
    border-radius: var(--radius-full);
    display: flex;
    align-items: center;
    justify-content: center;

    &--danger { background: var(--color-error-bg); color: var(--color-error); }
  }

  &__title {
    font-family: var(--font-heading);
    font-size: 18px;
    font-weight: 600;
    color: var(--color-text-primary);
  }

  &__text {
    font-size: 14px;
    color: var(--color-text-muted);
    line-height: 1.65;
    strong { color: var(--color-text-primary); }
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-3);
    margin-top: var(--space-2);
  }
}

.btn-danger {
  @extend .btn-primary;
  background: var(--color-error);
  color: white;
  &:hover { background: lighten(#EF4444, 8%); }
}
```

---

## Page 3: Car Form — Add/Edit (`/admin-[SLUG]/cars/new` and `/admin-[SLUG]/cars/:id`)

### Layout
```
┌──────────────────────────────────────────────────────────────────┐
│  TOPBAR                                                           │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  [← Inapoi la dashboard]                                         │
│  H1: Adauga masina noua  (or "Editeaza BMW X6 M")                │
│                                                                   │
│  ┌────────────────────────────────┬───────────────────────────┐  │
│  │                                │                            │  │
│  │  FORM FIELDS (left, ~60%)      │  IMAGE MANAGER (right)    │  │
│  │                                │  ┌─────────────────────┐  │  │
│  │  SECTION: Informatii generale  │  │ Drop zone           │  │  │
│  │  Marca           [___________] │  │ [Uploadeaza imagini] │  │  │
│  │  Model           [___________] │  └─────────────────────┘  │  │
│  │  Slug (auto)     [___________] │                            │  │
│  │  An fabricatie   [___________] │  IMAGE GRID (uploaded)     │  │
│  │  Culoare         [___________] │  ┌──┐ ┌──┐ ┌──┐ ┌──┐     │  │
│  │                                │  │  │ │  │ │  │ │  │     │  │
│  │  SECTION: Date tehnice          │  └──┘ └──┘ └──┘ └──┘     │  │
│  │  Combustibil    [Select ▾]      │  [✓ Cover] [🗑 × 4]        │  │
│  │  Transmisie     [Select ▾]      │                            │  │
│  │  Motorizare cm³ [___________]  │                            │  │
│  │  Putere CP      [___________]  │                            │  │
│  │  KM             [___________]  │                            │  │
│  │                                │                            │  │
│  │  SECTION: Pret & Finantare      │                            │  │
│  │  Pret EUR       [___________]  │                            │  │
│  │  Rata lunara    [___________]  │                            │  │
│  │  TVA            [Select ▾]     │                            │  │
│  │                                │                            │  │
│  │  SECTION: Descriere             │                            │  │
│  │  [Textarea — rich text]        │                            │  │
│  │                                │                            │  │
│  │  SECTION: Display               │                            │  │
│  │  [☐] In evidenta (homepage)    │                            │  │
│  │  [☐] Top Seller                │                            │  │
│  │  Sort order    [___________]   │                            │  │
│  │                                │                            │  │
│  └────────────────────────────────┴───────────────────────────┘  │
│                                                                   │
│  [Anuleaza]                        [Salveaza masina →]            │
└──────────────────────────────────────────────────────────────────┘
```

### Form Sections SCSS
```scss
.car-form-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);

  @include bp(lg) { grid-template-columns: 1fr 380px; }
}

.car-form-section {
  padding: var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-5);

  &__header {
    font-family: var(--font-heading);
    font-size: 15px;
    font-weight: 600;
    color: var(--color-text-primary);
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--color-border);
    display: flex;
    align-items: center;
    gap: var(--space-3);

    lucide-icon { color: var(--color-primary); }
  }
}

.form-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);

  @include bp(md) { grid-template-columns: repeat(2, 1fr); }

  &--3 {
    @include bp(md) { grid-template-columns: repeat(3, 1fr); }
  }
}
```

### Image Manager Component
```scss
.image-manager {
  position: sticky;
  top: calc(60px + var(--space-4)); // below admin topbar
}

.image-dropzone {
  padding: var(--space-8) var(--space-6);
  background: var(--color-surface-2);
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-xl);
  text-align: center;
  cursor: pointer;
  transition: border-color var(--dur-normal), background var(--dur-normal);

  &:hover, &.drag-over {
    border-color: var(--color-primary);
    background: var(--color-primary-alpha-10);
  }

  lucide-icon { color: var(--color-text-muted); margin-bottom: var(--space-3); }

  p { font-size: 14px; color: var(--color-text-muted); }
  strong { color: var(--color-text-secondary); }

  input[type="file"] {
    display: none;
  }
}

.image-grid-admin {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.image-item-admin {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 2px solid var(--color-border);
  transition: border-color var(--dur-fast);

  &.is-cover { border-color: var(--color-primary); }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__overlay {
    position: absolute;
    inset: 0;
    background: rgba(10, 10, 12, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    opacity: 0;
    transition: opacity var(--dur-fast);
  }

  &:hover &__overlay { opacity: 1; }

  &__badge {
    position: absolute;
    top: 6px;
    left: 6px;
    padding: 2px 8px;
    background: var(--color-primary);
    color: #0A0A0C;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-radius: var(--radius-xs);
  }

  // Action buttons on hover
  button {
    width: 28px;
    height: 28px;
    border-radius: var(--radius-sm);
    border: 1px solid rgba(255,255,255,0.2);
    background: rgba(10,10,12,0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: white;
    transition: background var(--dur-fast), border-color var(--dur-fast);

    &:hover { background: rgba(255,255,255,0.15); }
    &.btn-set-cover:hover { border-color: var(--color-primary); color: var(--color-primary); }
    &.btn-delete:hover { border-color: var(--color-error); color: var(--color-error); }
  }
}
```

### TypeScript (Image Manager)
```typescript
// image-manager.component.ts
@Component({ selector: 'app-image-manager' })
export class ImageManagerComponent {
  @Input() carId?: number;   // undefined for new car (upload after save)
  @Output() imagesChanged = new EventEmitter<CarImage[]>();

  images = signal<CarImage[]>([]);
  uploading = signal(false);

  onFileInput(event: Event) {
    const files = (event.target as HTMLInputElement).files;
    if (files) this.uploadFiles(Array.from(files));
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    const files = Array.from(event.dataTransfer?.files ?? []);
    this.uploadFiles(files);
  }

  async uploadFiles(files: File[]) {
    // Accept: image/jpeg, image/png, image/webp — max 5MB each
    const validFiles = files.filter(f => 
      ['image/jpeg','image/png','image/webp'].includes(f.type) && f.size < 5_000_000
    );

    this.uploading.set(true);
    for (const file of validFiles) {
      const formData = new FormData();
      formData.append('file', file);
      if (this.carId) formData.append('carId', this.carId.toString());

      const uploaded = await firstValueFrom(
        this.http.post<CarImage>('/api/upload', formData)
      );
      this.images.update(imgs => [...imgs, uploaded]);
    }
    this.uploading.set(false);
    this.imagesChanged.emit(this.images());
  }

  setCover(imageId: number) {
    this.images.update(imgs =>
      imgs.map(img => ({ ...img, isCover: img.id === imageId }))
    );
  }

  deleteImage(imageId: number) {
    // Optimistic remove
    this.images.update(imgs => imgs.filter(img => img.id !== imageId));
    this.http.delete(`/api/upload/${imageId}`).subscribe();
  }
}
```

### Form TypeScript (Add/Edit)
```typescript
// admin-car-form.component.ts
@Component({ selector: 'app-admin-car-form' })
export class AdminCarFormComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private carsService = inject(CarsService);
  private router = inject(Router);

  isEditMode = computed(() => !!this.route.snapshot.paramMap.get('id'));
  carId = computed(() => this.route.snapshot.paramMap.get('id'));
  saving = signal(false);

  form = new FormGroup({
    brand:        new FormControl('', [Validators.required]),
    model:        new FormControl('', [Validators.required]),
    slug:         new FormControl('', [Validators.required]),
    year:         new FormControl<number | null>(null, [Validators.required, Validators.min(1990)]),
    color:        new FormControl(''),
    fuelType:     new FormControl('', [Validators.required]),
    transmission: new FormControl('', [Validators.required]),
    engineCm3:    new FormControl<number | null>(null),
    horsepower:   new FormControl<number | null>(null),
    km:           new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
    price:        new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
    monthlyRate:  new FormControl<number | null>(null),
    tvaType:      new FormControl('nedeductibil'),
    description:  new FormControl(''),
    isFeatured:   new FormControl(false),
    isTopSeller:  new FormControl(false),
    sortOrder:    new FormControl(0),
  });

  // Auto-generate slug from brand + model
  ngOnInit() {
    combineLatest([
      this.form.get('brand')!.valueChanges,
      this.form.get('model')!.valueChanges,
    ]).pipe(
      debounceTime(400),
      map(([brand, model]) =>
        `${brand}-${model}`.toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^a-z0-9-]/g, '')
          .replace(/-+/g, '-')
      )
    ).subscribe(slug => {
      if (!this.isEditMode()) {
        this.form.patchValue({ slug }, { emitEvent: false });
      }
    });

    // Load existing car in edit mode
    if (this.isEditMode()) {
      this.carsService.getById(+this.carId()!).subscribe(car => {
        this.form.patchValue(car);
      });
    }
  }

  async save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    try {
      if (this.isEditMode()) {
        await firstValueFrom(this.carsService.update(+this.carId()!, this.form.value));
      } else {
        await firstValueFrom(this.carsService.create(this.form.value));
      }
      this.router.navigate([this.adminDashboardRoute()]);
    } finally {
      this.saving.set(false);
    }
  }
}
```

### Form Submit Bar (sticky bottom)
```html
<div class="car-form-submit-bar">
  <div class="car-form-submit-bar__inner container">
    <button type="button" class="btn-ghost" [routerLink]="adminDashboardRoute()">
      Anuleaza
    </button>
    <div style="display:flex; align-items:center; gap:var(--space-3)">
      <span class="form-save-hint" *ngIf="form.dirty">
        <lucide-icon name="info" [size]="14" />
        Modificari nesalvate
      </span>
      <button type="submit" class="btn-primary btn--lg"
              form="car-form"
              [disabled]="saving()">
        <lucide-icon name="save" *ngIf="!saving()" />
        {{ saving() ? 'Se salveaza...' : (isEditMode() ? 'Salveaza modificarile' : 'Adauga masina') }}
      </button>
    </div>
  </div>
</div>
```
```scss
.car-form-submit-bar {
  position: sticky;
  bottom: 0;
  background: rgba(10, 10, 12, 0.95);
  backdrop-filter: blur(12px);
  border-top: 1px solid var(--color-border);
  padding: var(--space-4) 0;
  z-index: var(--z-sticky);
  margin-top: var(--space-8);

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}

.form-save-hint {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--color-warning);
}
```

---

## Toast Notifications

Used for success/error feedback on CRUD operations:

```typescript
// toast.service.ts
showSuccess(msg: string) { /* ... */ }
showError(msg: string) { /* ... */ }
```

```scss
.toast-container {
  position: fixed;
  bottom: var(--space-6);
  right: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  z-index: var(--z-toast);
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-5);
  border-radius: var(--radius-lg);
  font-size: 14px;
  font-weight: 500;
  box-shadow: var(--shadow-lg);
  pointer-events: all;
  animation: toast-in var(--dur-normal) var(--ease-expo-out) forwards;

  &--success {
    background: var(--color-success-bg);
    border: 1px solid rgba(34, 197, 94, 0.3);
    color: var(--color-success);
  }

  &--error {
    background: var(--color-error-bg);
    border: 1px solid rgba(239, 68, 68, 0.3);
    color: var(--color-error);
  }
}

@keyframes toast-in {
  from { transform: translateX(100%); opacity: 0; }
  to   { transform: translateX(0); opacity: 1; }
}
```

---

## Admin Route Guard

```typescript
// admin.guard.ts
export const adminGuard: CanActivateFn = (route) => {
  const authService = inject(AdminAuthService);
  const router = inject(Router);
  const slug = route.paramMap.get('slug') || route.parent?.paramMap.get('slug');

  if (authService.isAuthenticated()) return true;

  return router.createUrlTree([`/admin-${slug}`]);
};
```

---

## Routing Configuration

```typescript
// admin.routes.ts
export const adminRoutes: Routes = [
  {
    path: 'admin-:slug',
    component: AdminLoginComponent,
    data: { ssr: false },
  },
  {
    path: 'admin-:slug',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    data: { ssr: false },
    children: [
      {
        path: 'dashboard',
        component: AdminDashboardComponent,
      },
      {
        path: 'cars/new',
        component: AdminCarFormComponent,
      },
      {
        path: 'cars/:id',
        component: AdminCarFormComponent,
      },
    ],
  },
];
```

---

## Admin Responsive Behavior

| Element | 375px | 768px | 1024px | 1440px |
|---|---|---|---|---|
| Topbar | Logo + logout only | Logo + nav | Full nav | Full nav |
| Stats | 2x2 grid | 4 col | 4 col | 4 col |
| Table | Horizontal scroll | Horizontal scroll | Full table | Full table |
| Car form | Single col | Single col | 60/40 split | 60/40 split |
| Image manager | Below form | Below form | Right sidebar sticky | Right sidebar sticky |
| Submit bar | Full width | Full width | Full width | Full width |

---

## Security Checklist (Admin)

- [ ] Admin routes use `data: { ssr: false }` — never server-rendered
- [ ] Admin URL slug is in `.env` — never hardcoded in source
- [ ] `robots.txt` has `Disallow: /admin-*`
- [ ] JWT stored in `localStorage` only — no cookies (avoids CSRF on simple setup)
- [ ] Token expiry: 24h — forced re-login after expiry
- [ ] All admin API endpoints require `Authorization: Bearer <token>` header
- [ ] File upload validates MIME type AND file extension on server
- [ ] File upload uses `sharp` to convert to WebP — prevents image bomb exploits
- [ ] Delete requires modal confirmation — not single-click
- [ ] `<meta name="robots" content="noindex, nofollow">` on all admin pages

---

*Page spec v1.0 — NextCar Cluj Admin Panel — 2026-05-16*
