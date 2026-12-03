import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  cartCount = 0;
  isLoggedIn = false;

  locationCity = 'Satara';
  locationState = 'Maharashtra';

  constructor(public router: Router) {

    this.updateCartCount();
    this.updateLoginStatus();
    this.loadLocation();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateCartCount();
        this.updateLoginStatus();
      });

    window.addEventListener('greenHeavenCartUpdated', () => {
      this.updateCartCount();
    });
  }

  loadLocation() {
    const savedLocation = localStorage.getItem('greenHeavenLocation');

    if (savedLocation) {
      try {
        const location = JSON.parse(savedLocation);
        this.locationCity = location.city || 'Satara';
        this.locationState = location.state || 'Maharashtra';
      } catch {
        localStorage.removeItem('greenHeavenLocation');
      }
    }
  }

  changeLocation() {
    alert('Button Click Working!');

    const city = window.prompt('Enter your city:', this.locationCity);

    if (city === null || city.trim() === '') return;

    const state = window.prompt('Enter your state:', this.locationState);

    if (state === null || state.trim() === '') return;

    this.locationCity = city.trim();
    this.locationState = state.trim();

    localStorage.setItem(
      'greenHeavenLocation',
      JSON.stringify({
        city: this.locationCity,
        state: this.locationState
      })
    );

    alert('Location Updated Successfully! 🌿');
  }

  updateCartCount() {
    const cart = JSON.parse(
      localStorage.getItem('greenHeavenCart') || '[]'
    );

    this.cartCount = cart.reduce(
      (total: number, item: any) => total + item.quantity,
      0
    );
  }

  updateLoginStatus() {
    this.isLoggedIn =
      localStorage.getItem('greenHeavenLoggedIn') === 'true';
  }

  logout() {
    localStorage.removeItem('greenHeavenLoggedIn');
    this.isLoggedIn = false;
    alert('Logout Successful! 🌿');
    this.router.navigate(['/login']);
  }
}