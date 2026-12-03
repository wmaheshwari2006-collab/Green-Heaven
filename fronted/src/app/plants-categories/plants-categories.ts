import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-plants-categories',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './plants-categories.html',
  styleUrl: './plants-categories.css'
})
export class PlantsCategories {

  categories = [
    {
      name: 'Natural Plants',
      image: '/assets/natural-plants.jpg',
      description: 'Bring freshness and greenery into your home.',
      link: '/natural-plants'
    },
    {
      name: 'Artificial Plants',
      image: 'https://5.imimg.com/data5/SELLER/Default/2021/1/SW/FT/PH/2235221/artificial-plants-1.jpg',
      description: 'Beautiful artificial plants for decoration.',
      link: '/artificial-plants'
    }
  ];
}