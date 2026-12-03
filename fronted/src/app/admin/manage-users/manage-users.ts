import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-users.html',
  styleUrls: ['./manage-users.css']
})
export class ManageUsers {
  users = [
    { initials: 'PS', name: 'Priya Sharma', email: 'priya@gmail.com', phone: '+91 98765 43210', orders: 12, status: 'Active' },
    { initials: 'RD', name: 'Rahul Desai', email: 'rahul@gmail.com', phone: '+91 98765 43211', orders: 8, status: 'Active' },
    { initials: 'SN', name: 'Sneha Nair', email: 'sneha@gmail.com', phone: '+91 98765 43212', orders: 5, status: 'Inactive' },
  ];
}