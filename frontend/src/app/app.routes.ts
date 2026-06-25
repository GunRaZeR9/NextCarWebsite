import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CarsComponent } from './pages/cars/cars';
import { CarDetailComponent } from './pages/car-detail/car-detail';
import { ContactComponent } from './pages/contact/contact';
import { FinantareComponent } from './pages/finantare/finantare';
import { LeasingComponent } from './pages/leasing/leasing';
import { BuyBackComponent } from './pages/buy-back/buy-back';
import { ClientiMultumitiComponent } from './pages/clienti-multumiti/clienti-multumiti';
import { AdminLoginComponent } from './pages/admin/admin-login/admin-login';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard';
import { AdminCarFormComponent } from './pages/admin/admin-car-form/admin-car-form';
import { adminGuard } from './core/guards/admin.guard';
import { environment } from '../environments/environment';

const adminSlug = environment.adminSlug;

export const appRoutes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'auto-stoc', component: CarsComponent },
  { path: 'auto-stoc/:slug', component: CarDetailComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'finantare', component: FinantareComponent },
  { path: 'leasing', component: LeasingComponent },
  { path: 'buy-back', component: BuyBackComponent },
  { path: 'clienti-multumiti', component: ClientiMultumitiComponent },
  // Legacy redirect support (SEO slug migration)
  { path: 'Anunturi/:slug', redirectTo: ({ params }) => `/auto-stoc/${params['slug']}` },
  {
    path: `admin-${adminSlug}`,
    children: [
      { path: '', component: AdminLoginComponent },
      { path: 'dashboard', component: AdminDashboardComponent, canActivate: [adminGuard] },
      { path: 'cars/new', component: AdminCarFormComponent, canActivate: [adminGuard] },
      { path: 'cars/:slug', component: AdminCarFormComponent, canActivate: [adminGuard] },
    ]
  },
  { path: '**', redirectTo: '' },
];
