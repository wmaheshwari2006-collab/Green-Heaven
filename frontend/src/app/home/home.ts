import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PlantService } from '../services/plant.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  searchText = '';
  cartCount = 0;

  allPlants: any[] = [];
  loading = false;
  errorMessage = '';

  constructor(private plantService: PlantService) {
    this.updateCartCount();
  }

  ngOnInit() {
    this.loadPlants();
  }

  loadPlants() {
    this.loading = true;
    this.errorMessage = '';

    this.plantService.getPlants().subscribe({
      next: (data: any[]) => {
        this.allPlants = data;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Plants loading error:', error);
        this.errorMessage = 'Unable to load plants. Please try again.';
        this.loading = false;
      }
    });
  }

  get filteredPlants(): any[] {
    const search = this.searchText.trim().toLowerCase();

    if (!search) {
      return [];
    }

    return this.allPlants
      .filter((plant: any) =>
        String(plant.name || '').toLowerCase().includes(search)
      )
      .map((plant: any) => {
        const category = String(plant.category || '').toLowerCase();
        const name = String(plant.name || '');

        if (category.includes('natural') &&
          !name.toLowerCase().startsWith('natural ')) {
          return { ...plant, name: 'Natural ' + name };
        }

        if (category.includes('artificial') &&
          !name.toLowerCase().startsWith('artificial ')) {
          return { ...plant, name: 'Artificial ' + name };
        }

        return plant;
      });
  }
  getPlantRoute(plant: any): string {
    const category = String(plant.category || '').toLowerCase();

    if (category.includes('artificial')) {
      return '/artificial-plants';
    }

    return '/natural-plants';
  }

  addToCart(plant: any) {
    let cart: any[] = JSON.parse(
      localStorage.getItem('greenHeavenCart') || '[]'
    );

    const existingItem = cart.find(
      (item: any) => item.name === plant.name
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        ...plant,
        quantity: 1
      });
    }

    localStorage.setItem(
      'greenHeavenCart',
      JSON.stringify(cart)
    );

    this.updateCartCount();

    window.dispatchEvent(new Event('greenHeavenCartUpdated'));

    alert(plant.name + ' added to cart successfully! 🌿');
  }

  updateCartCount() {
    let cart: any[] = JSON.parse(
      localStorage.getItem('greenHeavenCart') || '[]'
    );

    this.cartCount = cart.reduce(
      (total: number, item: any) =>
        total + (Number(item.quantity) || 0),
      0
    );
  }

  scrollToPlants() {
    document.getElementById('natural')?.scrollIntoView({
      behavior: 'smooth'
    });
  }
}