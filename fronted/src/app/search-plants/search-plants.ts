import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PlantService } from '../services/plant.service';

@Component({
  selector: 'app-search-plants',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-plants.html',
  styleUrl: './search-plants.css'
})
export class SearchPlants implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private plantService: PlantService,
    private cdr: ChangeDetectorRef
  ) {
    this.route.queryParams.subscribe(params => {
      this.selectedPlantType = params['plantType'] || '';
    });
  }

  selectedPlantType = '';

  searchText = '';
  selectedCategory = 'All';
  sortPrice = '';

  minPrice: number | null = null;
  maxPrice: number | null = null;

  plants: any[] = [];

  loading = false;
  errorMessage = '';

  ngOnInit() {
    this.loadPlants();
  }

  // Load Plants from Backend
  loadPlants() {

    this.loading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    this.plantService.getPlants().subscribe({

      next: (data: any) => {

        try {

          if (!Array.isArray(data)) {
            throw new Error('Invalid plants data');
          }

          this.plants = data.map((plant: any) => {

            const category =
              String(plant.category || '').toLowerCase();

            const plantName = String(
              plant.name || 'Unnamed Plant'
            );

            let displayName = plantName;

            if (category.includes('natural')) {
              if (!plantName.toLowerCase().startsWith('natural ')) {
                displayName = 'Natural ' + plantName;
              }
            } else if (category.includes('artificial')) {
              if (!plantName.toLowerCase().startsWith('artificial ')) {
                displayName = 'Artificial ' + plantName;
              }
            }

            return {
              ...plant,
              id: plant._id || plant.id,
              name: displayName,
              price: Number(plant.price) || 0,
              category: category.includes('natural')
                ? 'Natural'
                : 'Artificial',
              image: plant.image || ''
            };

          });

          // Artificial First, Natural Next
          this.plants.sort((a: any, b: any) => {

            if (a.category === 'Artificial' &&
                b.category === 'Natural') {
              return -1;
            }

            if (a.category === 'Natural' &&
                b.category === 'Artificial') {
              return 1;
            }

            return 0;
          });

        } catch (error) {

          console.error('Data processing error:', error);
          this.errorMessage = 'Unable to process plants data.';

        } finally {

          this.loading = false;
          this.cdr.detectChanges();

        }

      },

      error: (error: any) => {

        console.error('Backend Error:', error);

        this.errorMessage =
          'Unable to load plants. Please try again.';

        this.loading = false;
        this.cdr.detectChanges();

      }

    });

  }

  // Plant Type
  getPlantType(plant: any): string {

    const name = String(plant.name || '')
      .toLowerCase()
      .replace(/^(natural|artificial)\s+/, '');

    if (
      name.includes('succulent') ||
      name.includes('cactus')
    ) {
      return 'Succulent';
    }

    if (name.includes('hanging')) {
      return 'Hanging';
    }

    if (
      name.includes('garden') ||
      name.includes('outdoor')
    ) {
      return 'Outdoor';
    }

    return 'Indoor';

  }

  // Search and Filter Plants
  get filteredPlants() {

    let result = this.plants.filter((plant: any) => {

      const matchesMinPrice =
        this.minPrice === null ||
        plant.price >= this.minPrice;

      const matchesMaxPrice =
        this.maxPrice === null ||
        plant.price <= this.maxPrice;

      const matchesName =
        plant.name.toLowerCase().includes(
          this.searchText.trim().toLowerCase()
        );

      const matchesCategory =
        this.selectedCategory === 'All' ||
        plant.category === this.selectedCategory;

      const matchesPlantType =
        !this.selectedPlantType ||
        this.getPlantType(plant) === this.selectedPlantType;

      return (
        matchesName &&
        matchesCategory &&
        matchesPlantType &&
        matchesMinPrice &&
        matchesMaxPrice
      );

    });

    if (this.sortPrice === 'low') {
      result.sort((a: any, b: any) => a.price - b.price);
    }

    if (this.sortPrice === 'high') {
      result.sort((a: any, b: any) => b.price - a.price);
    }

    return result;

  }

  // Add to Cart
  addToCart(plant: any) {

    let cart = JSON.parse(
      localStorage.getItem('greenHeavenCart') || '[]'
    );

    const existingPlant = cart.find(
      (item: any) => item.id === plant.id
    );

    if (existingPlant) {
      existingPlant.quantity += 1;
    } else {
      cart.push({
        ...plant,
        quantity: 1
      });
    }

    localStorage.setItem(
      'greenHeavenCart',
      JSON.stringify(cart)
    );

    alert(
      plant.name + ' added to cart successfully! 🌿'
    );

  }

  // Clear Filters
  clearFilters() {

    this.searchText = '';
    this.selectedCategory = 'All';
    this.sortPrice = '';
    this.selectedPlantType = '';
    this.minPrice = null;
    this.maxPrice = null;

    this.router.navigate(['/search-plants']);

  }

}