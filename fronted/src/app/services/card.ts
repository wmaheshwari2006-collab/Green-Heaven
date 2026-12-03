import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class CardService { // nav CardService asel
    private cartItems: any[] = [];
    private cartCount = new BehaviorSubject<number>(0);
    cartCount$ = this.cartCount.asObservable();

    addToCart(plant: any) {
        this.cartItems.push(plant);
        this.cartCount.next(this.cartItems.length);
    }

    getCart() { return this.cartItems; }

    getTotal() {
        return this.cartItems.reduce((sum, item) => sum + item.price, 0);
    }
}