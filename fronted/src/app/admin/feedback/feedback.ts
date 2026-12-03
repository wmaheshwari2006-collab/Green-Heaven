import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent implements OnInit {
  formData = { customerName: '', product: '', rating: 5, comment: '' };
  feedbacks: any[] = [];
  products: any[] = [];
  stats: any = { total: 128, avgRating: '4.8', positive: 96, lowRating: 5 };

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.http.get<any[]>('http://localhost:5000/api/plants').subscribe(p => {
      this.products = p;
      if (p.length) this.formData.product = p[0].name;

      // JAR plants empty asel tar he default tak
      if (p.length === 0) {
        this.products = [
          { name: 'Money Plant', price: 299 },
          { name: 'Snake Plant', price: 399 },
          { name: 'Tulsi Plant', price: 199 }
        ];
        this.formData.product = this.products[0].name;
      }
    });
  }
  loadFeedback() {
    this.http.get<any>('http://localhost:5000/api/feedback').subscribe(res => {
      if (res.feedbacks && res.feedbacks.length > 0) {
        this.feedbacks = res.feedbacks;
        this.stats = res.stats;
      }
    });
  }

  // Ha function naslyamule error yet hota - Aata add kela!
  submitFeedback() {
    // validation
    if (!this.formData.customerName || !this.formData.comment) {
      alert('Name and comment required');
      return;
    }

    this.http.post('http://localhost:5000/api/feedback', this.formData).subscribe({
      next: (res: any) => {
        alert('Feedback added!');
        this.formData.comment = '';
        this.formData.customerName = '';
        this.loadFeedback(); // he sarvat important aahe
      },
      error: (err) => {
        console.log(err);
        alert('Error: ' + err.message);
      }
    });
  }
}