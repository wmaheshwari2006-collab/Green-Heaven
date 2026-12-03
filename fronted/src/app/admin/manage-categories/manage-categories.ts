import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-categories.html',
  styleUrl: './manage-categories.css'
})
export class ManageCategories {
  categories = [
    { id: 1, name: 'Indoor Plants', count: 12, image: '🌱' },
    { id: 2, name: 'Outdoor Plants', count: 18, image: '🌳' },
    { id: 3, name: 'Natural Plants', count: 25, image: '🌿' },
    { id: 4, name: 'Artificial Plants', count: 8, image: '🪴' }
  ];

  newCategory = '';
  newImage = '';
  editingId: number | null = null;
  editName = '';

  addCategory() {
    if (this.newCategory.trim()) {
      this.categories.push({
        id: Date.now(),
        name: this.newCategory,
        count: 0,
        image: this.newImage || '🌿'
      });
      this.newCategory = '';
      this.newImage = '';
    }
  }

  deleteCategory(id: number) {
    if (confirm('Delete karaycha ka?')) {
      this.categories = this.categories.filter(c => c.id !== id);
    }
  }

  startEdit(cat: any) {
    this.editingId = cat.id;
    this.editName = cat.name;
  }

  saveEdit(id: number) {
    const cat = this.categories.find(c => c.id === id);
    if (cat && this.editName.trim()) {
      cat.name = this.editName;
    }
    this.editingId = null;
  }

  onImageSelected(event: any, catId?: number) {
    const file = event.target.files[0];
    if (file) {
      // Simple - file name show karu, backend nantar
      const emoji = '🖼️';
      if (catId) {
        const cat = this.categories.find(c => c.id === catId);
        if (cat) cat.image = emoji;
      } else {
        this.newImage = emoji;
      }
      alert('Image selected: ' + file.name + ' (Backend la save hoil)');
    }
  }
}