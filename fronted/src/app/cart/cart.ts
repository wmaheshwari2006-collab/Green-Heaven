import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  cart: any[] = JSON.parse(
    localStorage.getItem('greenHeavenCart') || '[]'
  );

  get totalAmount() {
    return this.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  increaseQuantity(item: any) {
    item.quantity++;
    this.updateCart();
  }

  decreaseQuantity(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
    } else {
      this.removeItem(this.cart.indexOf(item));
      return;
    }

    this.updateCart();
  }

  removeItem(index: number) {
    this.cart.splice(index, 1);
    this.updateCart();
  }

  updateCart() {
    localStorage.setItem(
      'greenHeavenCart',
      JSON.stringify(this.cart)
    );
  }

}