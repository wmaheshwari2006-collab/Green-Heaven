import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-success.html',
  styleUrl: './order-success.css'
})
export class OrderSuccess {

  order: any = JSON.parse(
    localStorage.getItem('lastOrder') || 'null'
  );

  constructor() {

    if (this.order) {

      let orders = JSON.parse(
        localStorage.getItem('greenHeavenOrders') || '[]'
      );

      const alreadySaved = orders.some(
        (item: any) => item.id === this.order.id
      );

      if (!alreadySaved) {

        orders.push({
          ...this.order,
          status: 'Placed'
        });

        localStorage.setItem(
          'greenHeavenOrders',
          JSON.stringify(orders)
        );

      }
    }
  }

}