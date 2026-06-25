import { RenderMode, ServerRoute } from '@angular/ssr';
import { environment } from '../environments/environment';

const adminSlug = environment.adminSlug;

export const serverRoutes: ServerRoute[] = [
  // Dynamic car detail — SSR per request (data changes constantly)
  {
    path: 'auto-stoc/:slug',
    renderMode: RenderMode.Server,
  },
  // Old WordPress redirect — Server mode
  {
    path: 'Anunturi/:slug',
    renderMode: RenderMode.Server,
  },
  // Admin routes — no SSR (client-only)
  {
    path: `admin-${adminSlug}`,
    renderMode: RenderMode.Client,
  },
  {
    path: `admin-${adminSlug}/dashboard`,
    renderMode: RenderMode.Client,
  },
  {
    path: `admin-${adminSlug}/cars/new`,
    renderMode: RenderMode.Client,
  },
  {
    path: `admin-${adminSlug}/cars/:slug`,
    renderMode: RenderMode.Client,
  },
  // All public static routes — prerender at build time
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
