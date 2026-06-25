# 🚗 NextCar Cluj — Master Project Plan
**Client:** nextcarcluj.ro  
**Stack:** Angular 19 SSR · NestJS · PostgreSQL (or MySQL) · cPanel Hostico  
**Agents:** Ruflo Swarm (8 specialized agents)  
**Generated:** 2026-05-16  

---

## 📐 Executive Summary

Rebuild nextcarcluj.ro from WordPress/Elementor to a fully custom Angular 19 + NestJS stack. Zero paid plugins. Admin panel behind a secret URL with hardcoded password. Images stored locally on the Hostico server. All 8 pages recreated faithfully with editable text content. Mobile-first premium design powered by GSAP + Lenis animations.

---

## ⚠️ Critical Pre-Start Decision — Database

> **Good news:** Your Hostico cPanel supports PostgreSQL natively. You can create a PostgreSQL database directly in cPanel.

**Going with PostgreSQL (your preference):**

| Aspect | Details |
|--------|---------|
| **Database Engine** | PostgreSQL (native Hostico cPanel support) |
| **Cost** | Zero — included with your hosting plan |
| **Latency** | Same-server access, no external dependencies |
| **ORM** | TypeORM with `pg` driver (PostgreSQL adapter) |

**Why PostgreSQL here:**
- You're familiar with it ✓
- Hostico provides native support ✓
- TypeORM handles it flawlessly ✓
- Better for larger projects (JSONB, full-text search, etc.) ✓

**Setup:** Create the database in Hostico cPanel → note the host, db name, user, password → drop into `.env`.

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    HOSTICO cPanel                     │
│                                                       │
│  ┌──────────────────────────────────────────────┐   │
│  │          Node.js App (cPanel Selector)        │   │
│  │                                               │   │
│  │   NestJS (port 3000)                         │   │
│  │   ├── /api/*          → REST API             │   │
│  │   ├── /uploads/*      → Static car images    │   │
│  │   └── /*              → Serves Angular SSR   │   │
│  └──────────────────────────────────────────────┘   │
│                          ↑                            │
│           cPanel Proxy (Apache → Node.js)             │
│                          ↑                            │
│              nextcarcluj.ro (domain)                  │
│                                                       │
│  ┌──────────────────────────────────────────────┐   │
│  │     MySQL Database (cPanel → MySQL)           │   │
│  └──────────────────────────────────────────────┘   │
│                                                       │
│  /home/nextcar/                                       │
│  ├── app/              ← NestJS dist + Angular SSR   │
│  ├── uploads/          ← Car images (served static)  │
│  └── .env              ← Secrets                     │
└─────────────────────────────────────────────────────┘
```

**Why one unified server?** NestJS serves the Angular SSR bundle + static files + API — one process, one port, simple cPanel Node.js Selector setup. No nginx needed.

---

## 📁 Monorepo Structure

```
nextcar-cluj/
├── frontend/                    # Angular 19 SSR (Premium tier)
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   │   ├── services/
│   │   │   │   │   ├── cars.service.ts         # HTTP calls to API
│   │   │   │   │   ├── seo.service.ts           # Meta + JSON-LD
│   │   │   │   │   ├── analytics.service.ts     # GA4
│   │   │   │   │   ├── motion.service.ts        # GSAP + Lenis init
│   │   │   │   │   └── admin-auth.service.ts    # JWT token mgmt
│   │   │   │   ├── guards/
│   │   │   │   │   └── admin.guard.ts           # Protects /admin/*
│   │   │   │   └── interceptors/
│   │   │   │       └── auth.interceptor.ts      # Adds Bearer token
│   │   │   ├── shared/
│   │   │   │   ├── components/
│   │   │   │   │   ├── navbar/
│   │   │   │   │   ├── footer/
│   │   │   │   │   ├── car-card/                # Reusable listing card
│   │   │   │   │   ├── car-filter/              # Brand/Model/Year/Price/KM
│   │   │   │   │   ├── image-gallery/           # Lightbox gallery
│   │   │   │   │   └── cookie-consent/
│   │   │   │   └── pipes/
│   │   │   │       └── format-price.pipe.ts     # "€ 71 995" formatting
│   │   │   ├── pages/
│   │   │   │   ├── home/                        # Hero + filter + why us + brands + recent
│   │   │   │   ├── cars/                        # Full inventory with filter sidebar
│   │   │   │   ├── car-detail/                  # Gallery + specs + contact CTA
│   │   │   │   ├── finantare/                   # Financing info (editable content)
│   │   │   │   ├── leasing/                     # Leasing info (editable content)
│   │   │   │   ├── buy-back/                    # Buy-back info (editable content)
│   │   │   │   ├── contact/                     # Map + form + phone numbers
│   │   │   │   ├── clienti-multumiti/           # Testimonials grid
│   │   │   │   └── admin/
│   │   │   │       ├── admin-login/             # Password form → JWT
│   │   │   │       ├── admin-dashboard/         # Car list table
│   │   │   │       ├── admin-car-form/          # Add / Edit car form
│   │   │   │       └── admin.routes.ts
│   │   │   └── app.routes.ts
│   │   ├── assets/
│   │   │   └── icons/                           # SVG icon set (Lucide)
│   │   └── styles/
│   │       ├── tokens/
│   │       │   ├── _colors.scss
│   │       │   ├── _typography.scss
│   │       │   ├── _spacing.scss
│   │       │   └── _z-index.scss
│   │       └── styles.scss
│   └── package.json
│
├── backend/                     # NestJS
│   ├── src/
│   │   ├── cars/
│   │   │   ├── cars.controller.ts
│   │   │   ├── cars.service.ts
│   │   │   ├── cars.module.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-car.dto.ts
│   │   │   │   ├── update-car.dto.ts
│   │   │   │   └── filter-cars.dto.ts
│   │   │   └── entities/
│   │   │       ├── car.entity.ts
│   │   │       └── car-image.entity.ts
│   │   ├── auth/
│   │   │   ├── auth.controller.ts     # POST /api/auth/login
│   │   │   ├── auth.service.ts        # bcrypt compare + JWT sign
│   │   │   ├── jwt.guard.ts
│   │   │   └── auth.module.ts
│   │   ├── upload/
│   │   │   ├── upload.controller.ts   # POST /api/upload (Multer)
│   │   │   └── upload.module.ts
│   │   ├── contact/
│   │   │   ├── contact.controller.ts  # POST /api/contact → Nodemailer
│   │   │   └── contact.module.ts
│   │   ├── static-content/            # Editable page text (finantare, leasing, etc.)
│   │   │   ├── static-content.controller.ts
│   │   │   ├── static-content.service.ts
│   │   │   └── static-content.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts                    # Serves Angular SSR + static files
│   └── package.json
│
├── design-system/               # ui-ux-pro-max generated
│   ├── MASTER.md
│   └── pages/
│       ├── home.md
│       ├── cars.md
│       ├── car-detail.md
│       └── admin.md
│
├── .ruflo/
│   ├── config.json
│   ├── memory/
│   └── agents/
│       ├── coordinator.json
│       ├── frontend-agent.json
│       ├── backend-agent.json
│       ├── db-agent.json
│       ├── design-agent.json
│       ├── admin-agent.json
│       ├── deployment-agent.json
│       └── seo-agent.json
│
├── .mcp.json
├── CLAUDE.md
├── .env.example
└── README.md
```

---

## 🗃️ Database Schema

### `cars` table
```sql
CREATE TABLE cars (
  id            SERIAL PRIMARY KEY,
  brand         VARCHAR(100) NOT NULL,          -- 'BMW'
  model         VARCHAR(200) NOT NULL,          -- 'X6 M'
  slug          VARCHAR(300) UNIQUE NOT NULL,   -- 'bmw-x6-m'
  price         DECIMAL(10,2) NOT NULL,         -- 71995.00
  currency      VARCHAR(3) DEFAULT 'EUR',
  tva_type      TEXT CHECK (tva_type IN ('deductibil','nedeductibil')) DEFAULT 'nedeductibil',
  monthly_rate  DECIMAL(10,2),                  -- 900.00
  transmission  TEXT CHECK (transmission IN ('automata','manuala')) NOT NULL,
  engine_cm3    INT,                            -- 4395
  km            INT,                            -- 144336
  horsepower    INT,                            -- 600
  fuel_type     TEXT CHECK (fuel_type IN ('benzina','diesel','hybrid','electric','gpl')) NOT NULL,
  year          INT NOT NULL,                   -- 2020
  description   TEXT,
  is_featured   BOOLEAN DEFAULT false,          -- shows in "Recently Added"
  is_top_seller BOOLEAN DEFAULT false,          -- shows in "Cele mai vândute"
  sort_order    INT DEFAULT 0,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trigger to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_cars_updated_at BEFORE UPDATE ON cars
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### `car_images` table
```sql
CREATE TABLE car_images (
  id         SERIAL PRIMARY KEY,
  car_id     INT NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  filename   VARCHAR(500) NOT NULL,   -- stored relative: 'cars/bmw-x6-m/img1.webp'
  sort_order INT DEFAULT 0,
  is_cover   BOOLEAN DEFAULT false,    -- first/primary image
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### `static_content` table (for editable page text)
```sql
CREATE TABLE static_content (
  id         SERIAL PRIMARY KEY,
  page_key   VARCHAR(100) UNIQUE NOT NULL,  -- 'finantare', 'leasing', 'buy-back', etc.
  content    JSONB NOT NULL,                 -- flexible JSON block structure (JSONB for indexing)
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER update_static_content_updated_at BEFORE UPDATE ON static_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

---

## 🔐 Admin Authentication Flow

```
1. Admin navigates to /admin-[SECRET_SLUG]
   e.g. /admin-nx7k2p (set in .env, never publicized)

2. Angular shows login form → submits password

3. POST /api/auth/login
   Body: { password: "entered-password" }
   Server: bcrypt.compare(entered, HASHED_PASSWORD_FROM_ENV)

4. On success: returns { access_token: "JWT..." }

5. Angular stores token in localStorage
   auth.interceptor.ts adds Authorization: Bearer <token> to all /api calls

6. Admin guard on all /admin/* routes: checks token validity
   If expired/missing → redirect to /admin-[SECRET_SLUG]

7. JWT expiry: 24h (configurable in .env)
```

**Environment variables:**
```env
ADMIN_PASSWORD_HASH=<bcrypt hash of the real password>
ADMIN_JWT_SECRET=<random 64-char string>
ADMIN_JWT_EXPIRES=24h
ADMIN_URL_SLUG=nx7k2p    # the secret part of /admin-nx7k2p
```

> 🔒 The admin URL slug must be added to robots.txt disallow list and never linked from the public site.

---

## 🚗 Car Filter — API Query Design

```
GET /api/cars?
  brand=BMW&
  model=X6&
  year_from=2016&year_to=2026&
  price_from=1000&price_to=5000&
  km_from=0&km_to=50000&
  page=1&limit=12&
  sort=created_at:desc
```

Filter ranges map exactly to the current site's dropdowns. The Angular filter component emits a `FilterDto` object → service builds query params → calls API → updates signal.

---

## 📄 Page Inventory

| Route | Component | SSR | SEO Priority |
|-------|-----------|-----|-------------|
| `/` | HomeComponent | ✅ | Critical |
| `/auto-stoc` | CarsComponent | ✅ | High |
| `/auto-stoc/:slug` | CarDetailComponent | ✅ | High (per car) |
| `/cele-mai-vandute-masini` | CarsComponent (filtered) | ✅ | Medium |
| `/masini-sub-5000-euro` | CarsComponent (filtered) | ✅ | Medium |
| `/masini-sub-10-000-euro` | CarsComponent (filtered) | ✅ | Medium |
| `/masini-sub-15000-euro` | CarsComponent (filtered) | ✅ | Medium |
| `/finantare` | FinantareComponent | ✅ | Medium |
| `/leasing` | LeasingComponent | ✅ | Medium |
| `/buy-back` | BuyBackComponent | ✅ | Medium |
| `/contact` | ContactComponent | ✅ | High |
| `/clienti-multumiti` | ClientiComponent | ✅ | Low |
| `/admin-[SLUG]` | AdminLoginComponent | ❌ (no-SSR) | Blocked |
| `/admin-[SLUG]/dashboard` | AdminDashboard | ❌ (no-SSR) | Blocked |
| `/admin-[SLUG]/cars/new` | AdminCarForm | ❌ (no-SSR) | Blocked |
| `/admin-[SLUG]/cars/:id` | AdminCarForm | ❌ (no-SSR) | Blocked |

---

## 🎨 Design System (ui-ux-pro-max)

**Style:** Premium Minimalism with Dark Accents  
**Inspiration:** Luxury automotive + modern SaaS  

### Color Palette
```scss
// Primary palette
--color-primary:      #C8A95A;   // Gold — trust, premium automotive
--color-primary-dark: #A8893A;
--color-bg:           #0A0A0C;   // Near-black — premium feel
--color-surface:      #141418;   // Card backgrounds
--color-surface-2:    #1E1E24;   // Elevated surfaces
--color-border:       #2A2A32;   // Subtle borders
--color-text-primary: #F5F5F7;   // Near-white
--color-text-muted:   #8E8E9A;   // Secondary text
--color-accent:       #E8F4FD;   // Light blue — financing highlight
--color-success:      #22C55E;   // Available / in stock
--color-error:        #EF4444;
```

### Typography (Google Fonts)
```scss
--font-heading: 'Syne', sans-serif;       // Modern, geometric — strong headers
--font-body:    'Inter', sans-serif;       // Clean, readable — body text
--font-mono:    'JetBrains Mono', monospace; // Spec numbers, prices
```

### Animation Strategy (GSAP + Lenis)
- **Lenis:** Smooth scroll globally (ease: 0.1)
- **Hero:** GSAP timeline — heading split text reveal (0.8s, power2.out)
- **Car cards:** Stagger reveal on scroll (IntersectionObserver + GSAP from Y:40)
- **Page transitions:** Router fade (opacity + slight Y translate, 300ms)
- **Navbar:** Scroll-aware — transparent → solid after 80px scroll
- **Image gallery:** Custom lightbox with GSAP scale transition
- **Filter panel:** Smooth height animation with GSAP auto height

> All animations respect `prefers-reduced-motion` — set `gsap.defaults({ duration: 0 })` when reduced motion detected.

---

## 🤖 Ruflo Swarm — Agent Assignments

```
Coordinator Agent
├── Design Agent         → Runs ui-ux-pro-max, generates MASTER.md + page overrides
├── DB Agent             → Schema, TypeORM entities, migrations, seeders
├── Backend Agent        → NestJS modules, REST endpoints, file upload, email
├── Admin Agent          → Admin UI (CRUD forms, image uploader, dashboard table)
├── Frontend Agent       → All public Angular pages, routing, signals, animations
├── SEO Agent            → SSR setup, seo.service.ts, JSON-LD per page, sitemap.xml
└── Deployment Agent     → Build scripts, .env setup, cPanel deployment guide
```

**Parallel work streams (after scaffold):**
- Stream A (Backend Agent + DB Agent): API + database, running concurrently
- Stream B (Design Agent): Design system generated while backend scaffolds
- Stream C (Frontend Agent): Shells and routing while API is built
- Stream D (Admin Agent): Admin panel (starts after auth API is ready)
- Stream E (SEO Agent): SSR and meta setup (starts after pages exist)
- Stream F (Deployment Agent): Build + deploy scripts (starts last)

---

## 📋 Build Order (Numbered — Do Not Skip Steps)

### Phase 0 — Setup (Day 1 morning)
```
0.1  npm install -g ruflo
0.2  Create project folder: mkdir nextcar-cluj && cd nextcar-cluj
0.3  git init && git remote add origin [repo]
0.4  ruflo init --yes  →  .ruflo/ + CLAUDE.md created
0.5  Write .mcp.json (ruflo MCP server)
0.6  Spawn Design Agent → runs ui-ux-pro-max design-system generation
0.7  Review design-system/MASTER.md — approve colors, typography, style
```

### Phase 1 — Backend Foundation (Day 1-2)
```
1.1  Scaffold NestJS: nest new backend
1.2  Install: @nestjs/typeorm typeorm pg @nestjs/jwt bcrypt multer nodemailer
1.3  DB Agent: Write all TypeORM entities (Car, CarImage, StaticContent)
1.4  DB Agent: Configure TypeORM in app.module.ts (PostgreSQL connection via .env)
1.5  DB Agent: Run migrations → tables created
1.6  Backend Agent: Auth module (login endpoint + JWT guard)
1.7  Backend Agent: Cars module (full CRUD + filter endpoint)
1.8  Backend Agent: Upload module (Multer, save to /uploads/cars/:slug/)
1.9  Backend Agent: Contact module (Nodemailer → nextcarcluj@gmail.com)
1.10 Backend Agent: Static content module (GET/PUT per page_key)
1.11 Test all endpoints with curl / Postman before touching frontend
```

### Phase 2 — Angular Foundation (Day 2-3)
```
2.1  Scaffold: ng new frontend --ssr --routing --style=scss
2.2  Install: gsap lenis @angular/common @angular/forms lucide-angular
2.3  Write SCSS tokens (colors, typography, spacing, z-index)
2.4  Frontend Agent: Implement motion.service.ts (GSAP + Lenis init)
2.5  Frontend Agent: Build Navbar component (transparent→solid on scroll)
2.6  Frontend Agent: Build Footer component
2.7  Frontend Agent: Configure app.routes.ts (all routes including lazy admin)
2.8  Frontend Agent: Write cars.service.ts (HTTP client to /api/cars)
2.9  Frontend Agent: Write admin-auth.service.ts (login, token storage, logout)
2.10 Frontend Agent: Write auth.interceptor.ts (attach Bearer token)
2.11 Frontend Agent: Write admin.guard.ts (protect /admin/* routes)
```

### Phase 3 — Public Pages (Day 3-5)
```
3.1  Home page: Hero section + search filter widget
3.2  Home page: "De ce să ne alegi pe noi?" — 8 feature cards
3.3  Home page: Brand logos carousel (animated)
3.4  Home page: "Adăugate recent" — car cards grid (last 6 cars)
3.5  Cars page: Filter sidebar/dropdown + car grid (signals-based reactive)
3.6  Car detail page: Image gallery lightbox
3.7  Car detail page: Specs grid + price + monthly rate + CTA
3.8  Car detail page: "Contactează-ne" form (POST /api/contact)
3.9  Finanțare page: Editable content blocks (fetched from static_content API)
3.10 Leasing page: Same pattern as Finanțare
3.11 Buy-back page: Same pattern
3.12 Contact page: Embedded Google Map + phone numbers + contact form
3.13 Clienți mulțumiți: Testimonials grid (static seeded data initially)
3.14 Price-filtered routes (/masini-sub-5000-euro etc.): Reuse Cars page with preset filter
```

### Phase 4 — Admin Panel (Day 5-6)
```
4.1  Admin login page: Password form → POST /api/auth/login → store JWT
4.2  Admin dashboard: Table of all cars (paginated, sortable)
4.3  Admin dashboard: Actions — Add new / Edit / Delete / Toggle featured
4.4  Admin car form: All car fields (reactive form with validation)
4.5  Admin car form: Multi-image uploader (drag & drop, reorder, delete)
4.6  Admin car form: Cover image selector
4.7  Admin static content: Simple rich-text editor per page (Finanțare, Leasing, etc.)
4.8  Test full admin flow end-to-end
```

### Phase 5 — SEO & Performance (Day 6-7)
```
5.1  SEO Agent: seo.service.ts — dynamic title + meta + canonical per route
5.2  SEO Agent: JSON-LD for homepage (LocalBusiness schema)
5.3  SEO Agent: JSON-LD for car detail pages (Product schema)
5.4  SEO Agent: Generate sitemap.xml endpoint in NestJS
5.5  SEO Agent: robots.txt (disallow /admin-*)
5.6  Frontend Agent: Lazy load all images (loading="lazy" + NgOptimizedImage)
5.7  Frontend Agent: WebP conversion on upload (sharp library in NestJS)
5.8  Run Lighthouse: target ≥90 Performance, ≥95 SEO, ≥90 Accessibility
5.9  Fix any Lighthouse failures
```

### Phase 6 — Deployment to Hostico (Day 7-8)
```
6.1  Create MySQL database in cPanel → note host, db name, user, password
6.2  Build Angular SSR: npm run build (outputs browser/ + server/)
6.3  Build NestJS: npm run build (outputs dist/)
6.4  Copy Angular SSR output into NestJS to serve via @nestjs/serve-static
6.5  Upload entire app/ folder to server via FTP or cPanel File Manager
6.6  In cPanel Node.js Selector:
       - Create Node.js app
       - Node.js version: 20.x
       - Application root: /home/[user]/app
       - Application startup file: dist/main.js
6.7  SSH: cd ~/app && npm install --production
6.8  Create .env on server (never upload to git)
6.9  Run TypeORM migrations: node dist/migrations/run.js
6.10 Restart Node.js app in cPanel
6.11 Set up cPanel domain proxy: domain.com → localhost:3000
6.12 Verify SSL (Hostico includes free SSL — enable in cPanel)
6.13 Test all pages live
6.14 Test admin panel live
6.15 Set up cPanel cron: restart app on server reboot (or use PM2 via SSH)
```

---

## 🚀 Deployment — Hostico cPanel Detailed Guide

### Step-by-step cPanel Node.js Setup

```
cPanel → Software → Setup Node.js App → Create Application

Application Mode:    Production
Node.js Version:     20.x (or latest available)
Application Root:    app              (relative to /home/user/)
Application URL:     nextcarcluj.ro
Application Startup File: dist/main.js

→ Click Create
→ You'll see the app listed — note the port assigned
```

### NestJS `main.ts` for unified serving
```typescript
// backend/src/main.ts
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  // Serve Angular SSR
  app.setViewEngine('html');
  
  // Serve uploaded car images
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads',
  });
  
  // Serve Angular browser bundle
  app.useStaticAssets(join(__dirname, '..', 'browser'));
  
  // API prefix for all NestJS routes
  app.setGlobalPrefix('api');
  
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`NextCar app running on port ${port}`);
}
bootstrap();
```

### `.env` file (server only — never commit)
```env
# Database (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nextcar_prod
DB_USER=nextcar_user
DB_PASS=your_db_password
DB_DIALECT=postgres

# Or use a full PostgreSQL connection string:
# DATABASE_URL=postgresql://nextcar_user:your_db_password@localhost:5432/nextcar_prod

# Admin Auth
ADMIN_PASSWORD_HASH=$2b$12$...bcrypt_hash_here...
ADMIN_JWT_SECRET=your_64_char_random_secret
ADMIN_JWT_EXPIRES=24h
ADMIN_URL_SLUG=change-this-to-something-random

# Email (Nodemailer)
SMTP_HOST=mail.nextcarcluj.ro
SMTP_PORT=587
SMTP_USER=nextcarcluj@gmail.com
SMTP_PASS=your_email_password
CONTACT_TO=nextcarcluj@gmail.com

# App
PORT=3000
NODE_ENV=production
APP_URL=https://nextcarcluj.ro
UPLOAD_PATH=/home/nextcar/app/uploads
```

---

## 📦 Dependencies Summary

### Frontend (Angular)
```json
{
  "@angular/core": "^19.0.0",
  "@angular/ssr": "^19.0.0",
  "gsap": "^3.12.0",
  "lenis": "^1.1.0",
  "lucide-angular": "^0.383.0"
}
```

### Backend (NestJS)
```json
{
  "@nestjs/core": "^10.0.0",
  "@nestjs/typeorm": "^10.0.0",
  "typeorm": "^0.3.0",
  "pg": "^8.11.0",
  "@nestjs/jwt": "^10.0.0",
  "@nestjs/passport": "^10.0.0",
  "passport-jwt": "^4.0.0",
  "bcrypt": "^5.0.0",
  "multer": "^1.4.5",
  "sharp": "^0.33.0",
  "nodemailer": "^6.9.0",
  "@nestjs/serve-static": "^4.0.0",
  "class-validator": "^0.14.0",
  "class-transformer": "^0.5.0"
}
```

---

## ✅ Definition of Done

### Per-page checklist
- [ ] Renders correctly on mobile (375px), tablet (768px), desktop (1440px)
- [ ] No horizontal scroll on any breakpoint
- [ ] All animations respect `prefers-reduced-motion`
- [ ] Page has correct `<title>` and `<meta name="description">`
- [ ] JSON-LD structured data valid (for home + car detail)
- [ ] All images have `alt` text
- [ ] All links and buttons have visible focus states
- [ ] Loading state handled (skeleton or spinner)
- [ ] Error state handled (empty state, 404)

### Project-level checklist
- [ ] Lighthouse ≥90 Performance on all public pages
- [ ] Lighthouse ≥95 SEO on all public pages
- [ ] Lighthouse ≥90 Accessibility on all public pages
- [ ] Admin panel unreachable without correct URL + password
- [ ] Admin URL not linked anywhere in public site
- [ ] Admin URL in robots.txt `Disallow`
- [ ] Image upload converts to WebP, max 1MB per image
- [ ] Contact form sends email to client
- [ ] All filter combinations return correct results
- [ ] Car slug URLs match existing site (SEO preservation)
- [ ] SSL certificate active and enforced (HTTPS redirect)
- [ ] `.env` never committed to git
- [ ] Handoff documentation written for client content editing

---

## 🗺️ SEO Continuity — Slug Preservation

> Critical: existing Google rankings are for URLs like `/Anunturi/bmw-x6-m/`. We must preserve these OR implement 301 redirects.

**Recommendation:** Keep the same URL pattern `/auto-stoc/:slug` and **add a NestJS redirect** for old `/Anunturi/:slug` → 301 → `/auto-stoc/:slug`. This preserves any existing link juice.

```typescript
// In NestJS app.module.ts or a redirect controller
@Get('Anunturi/:slug')
redirectOldUrl(@Param('slug') slug: string, @Res() res: Response) {
  res.redirect(301, `/auto-stoc/${slug}`);
}
```

---

## 🕐 Timeline Estimate

| Phase | Work | Calendar Days |
|-------|------|--------------|
| 0 — Setup + Design System | Ruflo init, design tokens approved | Day 1 |
| 1 — Backend Foundation | NestJS + DB + all endpoints | Days 1-2 |
| 2 — Angular Foundation | Scaffold + services + guards | Days 2-3 |
| 3 — Public Pages | All 8 public pages | Days 3-5 |
| 4 — Admin Panel | Full CRUD admin UI | Days 5-6 |
| 5 — SEO & Performance | Lighthouse pass | Days 6-7 |
| 6 — Deployment | Hostico go-live | Days 7-8 |
| Buffer + client review | Revisions | Days 9-10 |

**Total: ~10 working days** with Ruflo swarm running parallel streams.

---

## 🎯 First Command to Run

When you're ready to start, paste this into a Claude Code session in your project folder:

```
I'm starting the NextCar Cluj rebuild project. 
Read the NEXTCAR-MASTER-PLAN.md in the current directory first.
Then:
1. Run the ruflo-init skill to set up the swarm
2. Spawn the Design Agent to run ui-ux-pro-max and generate design-system/MASTER.md
3. Scaffold the NestJS backend folder
Do all three in parallel. Confirm ruflo is installed before proceeding.
```

---

*Plan version 1.0 — Generated 2026-05-16*
