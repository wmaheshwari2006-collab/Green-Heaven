import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PlantService } from '../services/plant.service';

@Component({
  selector: 'app-natural-plants',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './natural-plants.html',
  styleUrl: './natural-plants.css'
})
export class NaturalPlants implements OnInit {

  constructor(
    private router: Router,
    private plantService: PlantService,
    private cdr: ChangeDetectorRef
  ) { }

  plants: any[] = [];
  loading = true;
  errorMessage = '';

  cart: any[] = JSON.parse(
    localStorage.getItem('greenHeavenCart') || '[]'
  );

  ngOnInit(): void {
    this.loadPlants();
  }

  // Load Natural Plants from Backend
  loadPlants(): void {
    this.loading = true;
    this.errorMessage = '';

    this.plantService.getPlants().subscribe({

      next: (data: any[]) => {

        console.log('Backend Plants:', data);

        this.plants = data.filter(plant =>
          String(plant.category || '')
            .toLowerCase()
            .includes('natural')
        );

        this.loading = false;
        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Natural Plants Error:', error);

        this.errorMessage =
          'Plants load nahi zale. Backend server check kara.';

        this.loading = false;
        this.cdr.detectChanges();

      }

    });
  }

  // Add to Cart
  addToCart(plant: any): void {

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
    this.updateCartCount();

    alert(plant.name + ' added to Cart successfully!');

  }

  // Save Cart
  saveCart(): void {

    localStorage.setItem(
      'greenHeavenCart',
      JSON.stringify(this.cart)
    );

  }

  // Update Header Cart Count
  updateCartCount(): void {

    window.dispatchEvent(
      new Event('greenHeavenCartUpdated')
    );

  }

  // Increase Quantity
  increaseQuantity(item: any): void {

    item.quantity++;

    this.saveCart();
    this.updateCartCount();

  }

  // Decrease Quantity
  decreaseQuantity(index: number): void {

    this.cart[index].quantity--;

    if (this.cart[index].quantity <= 0) {

      this.removeFromCart(index);

    } else {

      this.saveCart();
      this.updateCartCount();

    }

  }

  // Remove Cart Item
  removeFromCart(index: number): void {

    this.cart.splice(index, 1);

    this.saveCart();
    this.updateCartCount();

  }

  // Calculate Total
  get totalAmount(): number {

    return this.cart.reduce(
      (total, item) =>
        total + Number(item.price) * Number(item.quantity),
      0
    );

  }

  // Checkout
  checkout(): void {

    if (this.cart.length === 0) {

      alert('Your Cart is Empty!');

    } else {

      this.saveCart();
      this.router.navigate(['/checkout']);

    }

  }

}