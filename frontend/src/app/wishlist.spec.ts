import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private wishlist: any[] = [];

  constructor() {
    this.loadWishlist();
  }

  loadWishlist() {
    this.wishlist = JSON.parse(
      localStorage.getItem('greenHeavenWishlist') || '[]'
    );
  }

  getWishlist() {
    return this.wishlist;
  }

  addToWishlist(plant: any) {
    const exists = this.wishlist.find(
      item => item.id === plant.id
    );

    if (!exists) {
      this.wishlist.push(plant);

      localStorage.setItem(
        'greenHeavenWishlist',
        JSON.stringify(this.wishlist)
      );
    }
  }

  removeFromWishlist(id: number) {
    this.wishlist = this.wishlist.filter(
      plant => plant.id !== id
    );

    localStorage.setItem(
      'greenHeavenWishlist',
      JSON.stringify(this.wishlist)
    );
  }

  isInWishlist(id: number): boolean {
    return this.wishlist.some(
      plant => plant.id === id
    );
  }

}