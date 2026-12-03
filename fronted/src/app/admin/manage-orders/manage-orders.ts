import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-orders.html',
  styleUrls: ['./manage-orders.css']
})
export class ManageOrders {
  constructor(public router: Router) { }

  orders: any[] = [
    { customer: 'Rahul Sharma', email: 'rahul@gmail.com', plant: 'Snake Plant', price: 499, status: 'Pending' },
    { customer: 'Priya Patil', email: 'priya@gmail.com', plant: 'Money Plant', price: 299, status: 'Delivered' },
    { customer: 'Amit Verma', email: 'amit@gmail.com', plant: 'Bonsai Tree', price: 1299, status: 'Pending' },
    { customer: 'Sneha Joshi', email: 'sneha@gmail.com', plant: 'Aloe Vera', price: 350, status: 'Pending' },
    { customer: 'Aniket More', email: 'aniket@gmail.com', plant: 'Spider Plant', price: 450, status: 'Delivered' },
  ];

  searchText = ''; filterStatus = '';

  filteredOrders() {
    return this.orders.filter(o =>
      (o.customer.toLowerCase().includes(this.searchText.toLowerCase()) ||
        o.plant.toLowerCase().includes(this.searchText.toLowerCase())) &&
      (this.filterStatus == '' || o.status == this.filterStatus)
    );
  }

  markDelivered(o: any) {
    o.status = 'Delivered';
    alert('Order Delivered Successfully! ✅');
  }

  deleteOrder(o: any) {
    if (confirm('Are you sure you want to delete this order?')) {
      const idx = this.orders.indexOf(o);
      this.orders.splice(idx, 1);
    }
  }

  goDash() { this.router.navigate(['/admin/dashboard']); }
  goPlants() { this.router.navigate(['/admin/manage-plants']); }
  goUsers() { this.router.navigate(['/admin/users']); }
  goHome() { this.router.navigate(['/home']); }
}