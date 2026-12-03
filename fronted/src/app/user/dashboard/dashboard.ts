import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy
} from '@angular/core';

import { Router, RouterLink } from '@angular/router';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class UserDashboard implements OnInit, AfterViewInit, OnDestroy {

  orderCount = 0;
  listingCount = 0;
  wishlistCount = 0;

  recentOrders: any[] = [];

  private ordersChart?: Chart;
  private statusChart?: Chart;
  private plantsChart?: Chart;

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.createCharts();
    }, 100);
  }

  // Load Dashboard Data
  loadDashboardData(): void {

    // Recent Orders
    const savedOrders = localStorage.getItem('greenHeavenOrders');

    if (savedOrders) {
      try {
        const orders = JSON.parse(savedOrders);

        this.recentOrders = Array.isArray(orders)
          ? orders.slice().reverse().slice(0, 5)
          : [];

      } catch {
        this.recentOrders = [];
      }
    } else {

      // Check Last Order
      const lastOrder = localStorage.getItem('lastOrder');

      if (lastOrder) {
        try {
          const order = JSON.parse(lastOrder);
          this.recentOrders = [order];
        } catch {
          this.recentOrders = [];
        }
      } else {
        this.recentOrders = [];
      }
    }

    this.orderCount = this.recentOrders.length;

    // My Listings
    this.listingCount = 0;

    // Wishlist
    const wishlist = localStorage.getItem('greenHeavenWishlist');

    if (wishlist) {
      try {
        const plants = JSON.parse(wishlist);

        this.wishlistCount = Array.isArray(plants)
          ? plants.length
          : 0;

      } catch {
        this.wishlistCount = 0;
      }
    }
  }

  // Create Graphs
  createCharts(): void {

    // Monthly Orders Graph
    const ordersCanvas =
      document.getElementById('ordersChart') as HTMLCanvasElement;

    if (ordersCanvas) {
      this.ordersChart = new Chart(ordersCanvas, {
        type: 'bar',

        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],

          datasets: [{
            label: 'Orders',
            data: [2, 4, 3, 6, 5, this.orderCount],
            backgroundColor: '#2e7d32',
            borderRadius: 8
          }]
        },

        options: {
          responsive: true,
          maintainAspectRatio: false,

          plugins: {
            legend: {
              display: false
            }
          },

          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                precision: 0
              }
            }
          }
        }
      });
    }

    // Order Status Graph
    const statusCanvas =
      document.getElementById('statusChart') as HTMLCanvasElement;

    if (statusCanvas) {
      this.statusChart = new Chart(statusCanvas, {
        type: 'doughnut',

        data: {
          labels: ['Delivered', 'Pending', 'Cancelled'],

          datasets: [{
            data: [5, 2, 1],
            backgroundColor: [
              '#2e7d32',
              '#ffb300',
              '#e57373'
            ],
            borderWidth: 0
          }]
        },

        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      });
    }

    // Plant Categories Graph
    const plantsCanvas =
      document.getElementById('plantsChart') as HTMLCanvasElement;

    if (plantsCanvas) {
      this.plantsChart = new Chart(plantsCanvas, {
        type: 'pie',

        data: {
          labels: ['Natural Plants', 'Artificial Plants'],

          datasets: [{
            data: [4, 2],
            backgroundColor: [
              '#43a047',
              '#81c784'
            ],
            borderWidth: 0
          }]
        },

        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      });
    }
  }

  // Destroy Graphs
  ngOnDestroy(): void {
    this.ordersChart?.destroy();
    this.statusChart?.destroy();
    this.plantsChart?.destroy();
  }

  // Logout
  logout(): void {
    localStorage.removeItem('greenHeavenLoggedIn');
    this.router.navigate(['/login']);
  }

}