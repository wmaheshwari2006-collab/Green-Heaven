import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const isLoggedIn =
    localStorage.getItem('greenHeavenLoggedIn') === 'true';

  if (isLoggedIn) {
    return true;
  }

  alert('Please Login First! 🌿');

  router.navigate(['/login']);

  return false;
};