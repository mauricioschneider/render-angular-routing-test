import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const NotLoggedGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // TODO: Connect this to your real AuthService
  const isLoggedIn = false;

  if (isLoggedIn) {
    // If user is already logged in, kick them to dashboard
    router.navigate(['/']);
    return false;
  }
  return true;
};
