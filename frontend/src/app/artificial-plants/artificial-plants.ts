import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PlantService } from '../services/plant.service';

@Component({
  selector: 'app-artificial-plants',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './artificial-plants.html',
  styleUrl: './artificial-plants.css'
})
export class ArtificialPlants implements OnInit {

  constructor(
    private router: Router,
    private plantService: PlantService,
    private cdr: ChangeDetectorRef
  ) { }

  cart: any[] = JSON.parse(
    localStorage.getItem('greenHeavenCart') || '[]'
  );

  plants: any[] = [];
  loading = true;
  errorMessage = '';

  ngOnInit() {
    this.loadPlants();
  }

  loadPlants() {
    this.plantService.getPlants().subscribe({
      next: (data: any[]) => {

        console.log('Plant Data:', data);

        console.log('Image URLs:', data.map(p => ({
          name: p.name,
          image: p.image
        })));

        this.plants = data.filter(plant =>
          String(plant.category || '')
            .trim()
            .toLowerCase()
            .includes('artificial')
        );

        console.log('FILTERED DATA:', JSON.stringify(this.plants, null, 2));

        console.log('Artificial Plants Data:', this.plants);

        this.loading = false;
        this.cdr.detectChanges();

        console.log('Loading:', this.loading);
        console.log('Artificial Plants:', this.plants);
      },

      error: (error) => {
        console.error('Error loading plants:', error);
        this.errorMessage = 'Artificial Plants load nahi zale.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  addToCart(plant: any) {
    const cartPlant = {
      id: plant._id || plant.id,
      name: plant.name,
      price: plant.price,
      image: plant.image,
      category: plant.category
    };

    const existing = this.cart.find(
      item => item.id === cartPlant.id
    );

    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({
        ...cartPlant,
        quantity: 1
      });
    }

    this.saveCart();

    window.dispatchEvent(
      new Event('greenHeavenCartUpdated')
    );

    alert(plant.name + ' added to Cart successfully!');
  }

  saveCart() {
    localStorage.setItem(
      'greenHeavenCart',
      JSON.stringify(this.cart)
    );
  }

  increaseQuantity(item: any) {
    item.quantity++;
    this.saveCart();
    window.dispatchEvent(new Event('greenHeavenCartUpdated'));
  }

  decreaseQuantity(index: number) {
    this.cart[index].quantity--;

    if (this.cart[index].quantity <= 0) {
      this.removeFromCart(index);
    } else {
      this.saveCart();
      window.dispatchEvent(new Event('greenHeavenCartUpdated'));
    }
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
    this.saveCart();
    window.dispatchEvent(new Event('greenHeavenCartUpdated'));
  }

  get totalAmount() {
    return this.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  checkout() {
    if (this.cart.length === 0) {
      alert('Your Cart is Empty!');
    } else {
      this.saveCart();
      this.router.navigate(['/checkout']);
    }
  }
}