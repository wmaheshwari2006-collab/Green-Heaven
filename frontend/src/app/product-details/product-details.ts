import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  plant: any = null;
  quantity = 1;

  plants = [
    {
      id: 1,
      name: 'Money Plant',
      price: 199,
      category: 'Natural',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500',
      description: 'Beautiful indoor Money Plant. Perfect for home decoration.'
    },
    {
      id: 2,
      name: 'Snake Plant',
      price: 299,
      category: 'Natural',
      image: 'https://images.unsplash.com/photo-1599598177998-69e2e2d53d6e?w=500',
      description: 'Beautiful Snake Plant for indoor decoration.'
    },
    {
      id: 3,
      name: 'Monstera Plant',
      price: 399,
      category: 'Natural',
      image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500',
      description: 'Attractive Monstera Plant for your home.'
    },
    {
      id: 4,
      name: 'Areca Palm',
      price: 599,
      category: 'Natural',
      image: 'https://images.unsplash.com/photo-1525498128493-380d1990a112?w=500',
      description: 'Beautiful Areca Palm indoor plant.'
    },
    {
      id: 5,
      name: 'Succulent Plant',
      price: 199,
      category: 'Natural',
      image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500',
      description: 'Beautiful and attractive Succulent Plant.'
    },
    {
      id: 6,
      name: 'Artificial Money Plant',
      price: 199,
      category: 'Artificial',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500',
      description: 'Beautiful artificial Money Plant for decoration.'
    }
  ];

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const plantName = params['name'];

      this.plant = this.plants.find(
        p => p.name.toLowerCase() ===
          (plantName || 'Money Plant').toLowerCase()
      ) || this.plants[0];

      this.quantity = 1;
    });
  }

  increaseQuantity(): void {
    this.quantity++;
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    const cart = JSON.parse(
      localStorage.getItem('greenHeavenCart') || '[]'
    );

    const existing = cart.find(
      (item: any) => item.name === this.plant.name
    );

    if (existing) {
      existing.quantity += this.quantity;
    } else {
      cart.push({
        name: this.plant.name,
        price: this.plant.price,
        quantity: this.quantity,
        image: this.plant.image
      });
    }

    localStorage.setItem('greenHeavenCart', JSON.stringify(cart));

    window.dispatchEvent(new Event('greenHeavenCartUpdated'));

    alert('Plant Added to Cart Successfully! 🌿');
  }

  buyNow(): void {
    this.addToCart();
    window.location.href = '/checkout';
  }

  addToWishlist(): void {
    const wishlist = JSON.parse(
      localStorage.getItem('greenHeavenWishlist') || '[]'
    );

    const exists = wishlist.some(
      (item: any) => item.name === this.plant.name
    );

    if (!exists) {
      wishlist.push(this.plant);
      localStorage.setItem(
        'greenHeavenWishlist',
        JSON.stringify(wishlist)
      );
    }

    alert('Added to Wishlist! ❤️');
  }

}