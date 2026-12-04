import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manage-plants',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-plants.html',
  styleUrls: ['./manage-plants.css']
})
export class ManagePlants {
  plants = [
    { name: 'Money Plant', price: 299, stock: 45, cat: 'Indoor' },
    { name: 'Rose Plant', price: 450, stock: 20, cat: 'Flowering' },
    { name: 'Tulsi Plant', price: 150, stock: 60, cat: 'Medicinal' },
  ];
}