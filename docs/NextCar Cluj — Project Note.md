---
title: NextCar Cluj — Project Note
date: 2026-05-17
tags:
  - project/active
  - client/nextcarcluj
  - stack/angular
  - stack/nestjs
aliases:
  - NextCarWebsite
  - nextcarcluj.ro
status: in-progress
phase: "3 — Public Pages"
client: nextcarcluj.ro
repo: d:/Repos/NextCarWebsite
---

# NextCar Cluj

> [!info] Project Brief
> Full rebuild of [nextcarcluj.ro](https://nextcarcluj.ro) — premium used-car dealership in Cluj, Romania. Migrating from WordPress/Elementor to a custom Angular 19 SSR + NestJS + MySQL stack hosted on Hostico cPanel.

## Stack

| Layer | Technology |
|---|---|
| Frontend | Angular 19 SSR · GSAP · Lenis · SCSS |
| Backend | NestJS 10 · TypeORM |
| Database | MySQL (Hostico cPanel native) |
| Images | Sharp → WebP · Multer upload |
| Auth | bcrypt + JWT (24h expiry) |
| Hosting | Hostico cPanel · Node.js Selector |
| Animations | GSAP + Lenis (prefers-reduced-motion respected) |
| Fonts | Syne (headings) · Inter (body) · JetBrains Mono (prices) |

## Architecture

```
nextcarcluj.ro
    ↓ Apache proxy
NestJS :3000
    ├── /api/*       → REST API
    ├── /uploads/*   → Car images (WebP, max 1200px)
    └── /*           → Angular SSR bundle
        ↓
MySQL (cPanel)
```

One unified process — no nginx, no Docker, simple cPanel Node.js Selector setup.

## Monorepo Layout

```
NextCarWebsite/
├── frontend/        Angular 19 SSR — 11 pages, guards, interceptors
├── backend/         NestJS — all modules scaffolded
├── design-system/   MASTER.md + page specs (ui-ux-pro-max output)
├── docs/            ← you are here
├── scripts/
├── NEXTCAR-MASTER-PLAN.md
├── handoff.md
└── .env             ← never commit
```

## Backend Modules

| Module | Route | Auth |
|---|---|---|
| cars | `GET /api/cars` · `POST/PUT/DELETE /api/cars` | GET: public · write: JWT |
| auth | `POST /api/auth/login` | Public |
| upload | `POST /api/upload/cars/:carId` | JWT |
| contact | `POST /api/contact` | Public |
| static-content | `GET/PUT /api/content/:pageKey` | GET: public · PUT: JWT |

## Frontend Pages

| Route | Component | SSR |
|---|---|---|
| `/` | HomeComponent | ✅ |
| `/auto-stoc` | CarsComponent | ✅ |
| `/auto-stoc/:slug` | CarDetailComponent | ✅ |
| `/cele-mai-vandute-masini` | CarsComponent (filtered) | ✅ |
| `/masini-sub-5000-euro` | CarsComponent (filtered) | ✅ |
| `/masini-sub-10-000-euro` | CarsComponent (filtered) | ✅ |
| `/masini-sub-15000-euro` | CarsComponent (filtered) | ✅ |
| `/finantare` | FinantareComponent | ✅ |
| `/leasing` | LeasingComponent | ✅ |
| `/buy-back` | BuyBackComponent | ✅ |
| `/contact` | ContactComponent | ✅ |
| `/clienti-multumiti` | ClientiComponent | ✅ |
| `/admin-[SLUG]` | AdminLogin | ❌ no-SSR |
| `/admin-[SLUG]/dashboard` | AdminDashboard | ❌ no-SSR |

## Design Tokens

```scss
--color-primary:      #C8A95A;   /* Gold */
--color-bg:           #0A0A0C;   /* Near-black */
--color-surface:      #141418;
--color-text-primary: #F5F5F7;
--color-text-muted:   #8E8E9A;
```

## Phase Status

- [x] Phase 0 — Ruflo init · design system generated
- [x] Phase 1 — NestJS backend (all modules, entities, DTOs, builds clean)
- [x] Phase 2 — Angular 19 SSR scaffold (11 pages, services, guards)
- [ ] Phase 3 — Public pages (hero, car filter, detail lightbox) ← **current**
- [ ] Phase 4 — Admin panel (drag-drop image upload, CRUD)
- [ ] Phase 5 — SEO · Lighthouse ≥ 90
- [ ] Phase 6 — Hostico cPanel deployment

## Current Blockers (as of 2026-05-17)

> [!bug] Hero layout broken
> `.hero__content` in `frontend/src/app/pages/home/home.scss` has `max-width: 680px` but no `margin: 0 auto` — all content left-aligns.
> **Fix:** add `margin: 0 auto` to `.hero__content`.

> [!bug] Buttons non-functional
> Buttons render but clicks don't trigger navigation. Likely cause: RouterLink misconfiguration or z-index overlay blocking events. Debug via DevTools → computed styles → event listeners.

## Key Decisions

> [!important] MySQL not PostgreSQL
> Despite master plan mentioning PostgreSQL, the implemented backend uses **MySQL** — the only natively supported database on Hostico cPanel. All TypeORM queries and entities use MySQL syntax.

> [!important] Admin URL is secret
> Admin slug is stored in `.env` as `ADMIN_URL_SLUG`. Must be in `robots.txt` `Disallow` list. Never link from the public site.

> [!important] SEO slug continuity
> Old WordPress URLs: `/Anunturi/:slug` → 301 redirect → `/auto-stoc/:slug`
> NestJS redirect controller preserves Google rankings.

> [!important] Images always WebP
> All uploads converted via Sharp · max 1200px wide · 80% quality · stored at `/uploads/cars/:slug/`

## Dev Commands

```bash
# Frontend
cd frontend && npm run start        # http://localhost:4200

# Backend
cd backend && npm run start:dev     # http://localhost:3000

# Build (from root)
npm run build
```

## Deployment Checklist (Phase 6)

- [ ] Create MySQL DB in Hostico cPanel
- [ ] Build Angular SSR: `npm run build` in frontend
- [ ] Build NestJS: `npm run build` in backend
- [ ] Copy Angular SSR output into NestJS `dist/browser/`
- [ ] Upload `app/` to server via FTP
- [ ] cPanel Node.js Selector: startup file `dist/main.js`, Node 20.x
- [ ] SSH: `npm install --production`
- [ ] Create `.env` on server — never upload
- [ ] Run TypeORM migrations
- [ ] Enable SSL in cPanel (free Hostico SSL)
- [ ] Verify all pages live
- [ ] Test admin panel live
- [ ] Lighthouse audit ≥ 90 on all public pages

## Definition of Done

- [ ] Mobile (375px) · tablet (768px) · desktop (1440px) — no horizontal scroll
- [ ] All animations respect `prefers-reduced-motion`
- [ ] Correct `<title>` + `<meta description>` on every page
- [ ] JSON-LD: LocalBusiness (home) · Product (car detail)
- [ ] Lighthouse ≥90 Performance · ≥95 SEO · ≥90 Accessibility
- [ ] Admin URL not reachable without correct slug + password
- [ ] Admin URL in `robots.txt` Disallow
- [ ] Contact form delivers email to client
- [ ] `.env` never in git

## Related

- [[NextCar Cluj — Handoff]] %%link when handoff note is created%%
- [[NextCar Cluj — Design System]] %%design-system/MASTER.md%%
- [[NextCar Cluj — Backend API]] %%backend module details%%
