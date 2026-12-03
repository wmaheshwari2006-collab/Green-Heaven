import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.html',
  styleUrls: ['./wishlist.css']
})
export class Wishlist implements OnInit {
  wishlistItems: any[] = [];

  ngOnInit() {
    const data = localStorage.getItem('wishlist');
    this.wishlistItems = data ? JSON.parse(data) : [];
  }

  save() {
    localStorage.setItem('wishlist', JSON.stringify(this.wishlistItems));
  }

  removeItem(id: any) {
    this.wishlistItems = this.wishlistItems.filter(item => item.id !== id);
    this.save();
  }

  addToCart(item: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (!cart.find((c: any) => c.id === item.id)) {
      cart.push({ ...item, quantity: 1 });
      localStorage.setItem('cart', JSON.stringify(cart));
    }
    this.removeItem(item.id);
    alert(item.name + ' Added to Cart!');
  }

  clearAll() {
    this.wishlistItems = [];
    localStorage.removeItem('wishlist');
  }
}