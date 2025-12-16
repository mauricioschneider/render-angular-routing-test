import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { NotLoggedGuard } from './guards/not-logged-guard';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
    title: 'Login | Direct Manager',
    canActivate: [NotLoggedGuard]
  },
  {
    path: 'registrazione',
    component: Register,
    title: 'Registrati | Direct Manager',
    canActivate: [NotLoggedGuard]
  }
];
