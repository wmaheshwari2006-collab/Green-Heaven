import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {

  customerName = '';
  mobileNumber = '';
  address = '';

  cart: any[] = JSON.parse(
    localStorage.getItem('greenHeavenCart') || '[]'
  );

  constructor(private router: Router) { }

  get totalAmount() {
    return this.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  placeOrder() {

    if (!this.customerName || !this.mobileNumber || !this.address) {
      alert('Please fill all details!');
      return;
    }

    if (!/^[0-9]{10}$/.test(this.mobileNumber)) {
      alert('Please enter a valid 10 digit mobile number!');
      return;
    }

    if (this.cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const order = {
      id: 'GH' + Date.now(),
      customerName: this.customerName,
      mobileNumber: this.mobileNumber,
      address: this.address,
      items: this.cart,
      total: this.totalAmount,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      status: 'Placed'
    };

    // 1. Last order - Success page sathi
    localStorage.setItem('lastOrder', JSON.stringify(order));

    // 2. Sagle orders - History sathi (HE NAVIN AAHE)
    const allOrders = JSON.parse(localStorage.getItem('greenHeavenOrders') || '[]');
    allOrders.push(order);
    localStorage.setItem('greenHeavenOrders', JSON.stringify(allOrders));

    // 3. Cart khali kar
    localStorage.setItem('greenHeavenCart', '[]');

    this.router.navigate(['/order-success']);
  }
}