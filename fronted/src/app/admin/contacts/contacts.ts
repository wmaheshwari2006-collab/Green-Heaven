import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-contacts',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './contacts.html',
  styleUrls: ['./contacts.css']
})
export class AdminContactsComponent implements OnInit {

  contacts: any[] = [];
  loading = true;
  errorMessage = '';

  private apiUrl = 'http://localhost:5000/api/contacts';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadContacts();
  }

  // Load Contacts
  loadContacts(): void {
    this.loading = true;

    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.contacts = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Contact Error:', error);
        this.errorMessage = 'Unable to load contact messages.';
        this.loading = false;
      }
    });
  }

  // Unread Messages Count
  get unreadCount(): number {
    return this.contacts.filter(c => !c.isRead).length;
  }

  // Mark as Read
  markAsRead(id: string): void {
    this.http.put<any>(`${this.apiUrl}/${id}`, {}).subscribe({
      next: (response) => {
        const updated = response.data || response;
        this.contacts = this.contacts.map(contact =>
          contact._id === id ? updated : contact
        );
      },
      error: (error) => {
        console.error('Update Error:', error);
        alert('Unable to update message status.');
      }
    });
  }

  // Delete Contact
  deleteContact(id: string): void {
    if (confirm('Are you sure you want to delete this message?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => {
          this.contacts = this.contacts.filter(
            contact => contact._id !== id
          );
        },
        error: (error) => {
          console.error('Delete Error:', error);
          alert('Unable to delete message.');
        }
      });
    }
  }
}