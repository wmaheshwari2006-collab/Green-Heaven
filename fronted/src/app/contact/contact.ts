import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  form = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  isLoading = false;

  constructor(private http: HttpClient) { }

  sendMessage() {
    if (
      !this.form.name.trim() ||
      !this.form.email.trim() ||
      !this.form.message.trim()
    ) {
      alert('Please fill Name, Email and Message fields');
      return;
    }

    this.isLoading = true;

    this.http.post('http://localhost:5000/api/contacts', this.form).subscribe({
      next: () => {
        alert('Message Sent Successfully! 🌱');
        this.form = {
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        };
        this.isLoading = false;
      },
      error: (err) => {
        console.log(err);
        alert('Backend not connected - check port 3000');
        this.isLoading = false;
      }
    });
  }
}