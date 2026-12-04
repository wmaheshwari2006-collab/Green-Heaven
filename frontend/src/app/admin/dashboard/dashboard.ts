import { CommonModule } from '@angular/common';
import { Component, AfterViewInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements AfterViewInit {
  constructor(public router: Router) { }

  ngAfterViewInit() {
    const ctx = document.getElementById('salesChart') as HTMLCanvasElement;
    if (ctx) {
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Sales',
            data: [1200, 1900, 1500, 2200, 1800, 2500, 2100],
            borderColor: '#15803d',
            backgroundColor: 'rgba(21,128,61,0.12)',
            fill: true,
            tension: 0.45,
            borderWidth: 3,
            pointRadius: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false }, border: { display: false } },
            y: { display: false }
          }
        }
      });
    }
  }

  goPlants() { this.router.navigate(['/admin/manage-plants']); }
  goOrders() { this.router.navigate(['/admin/orders']); }
  goCategories() { this.router.navigate(['/admin/categories']); }
  goUsers() { this.router.navigate(['/admin/users']); }
  goReports() { this.router.navigate(['/admin/reports']); }
  goFeedback() { this.router.navigate(['/admin/feedback']); }
  goContacts() { this.router.navigate(['/admin/contacts']); }
  logout() {
    localStorage.removeItem('isAdmin');
     this.router.navigate(['/admin-login']); 
    }
}