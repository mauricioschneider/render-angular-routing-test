import { Routes } from '@angular/router';
import { Page404 } from './shared/page-404/page-404';

export const routes: Routes = [
  {
    path: '',
    // Lazy loads the internal app features
    loadChildren: () => import('./features/features.routes').then(m => m.routes)
  },
  {
    path: 'auth',
    // Lazy loads the authentication section
    loadChildren: () => import('./auth/auth.routes').then(m => m.routes)
  },
  {
    path: 'page-404',
    component: Page404,
    title: '404 | Direct Manager'
  },
  {
    path: '**',
    pathMatch: 'full',
    redirectTo: '/page-404'
  }
];
