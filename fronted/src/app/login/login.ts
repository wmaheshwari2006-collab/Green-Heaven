import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  message = '';

  constructor(private router: Router, private http: HttpClient) { }

  loginUser() {
    this.message = '';

    if (!this.email || !this.password) {
      this.message = 'Please enter Email and Password!';
      return;
    }

    // Backend la call - 3000 port
    this.http.post('http://localhost:5000/api/users/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        if (res.success) {
          localStorage.setItem('userEmail', res.user.email);
          localStorage.setItem('userName', res.user.name);
          localStorage.setItem('isLoggedIn', 'true');

          // ADMIN CHECK - Hach tula pahije hota!
          if (res.user.email?.toLowerCase() === 'admin@gmail.com') {
            this.router.navigate(['/admin/dashboard']);
          } else {
            this.router.navigate(['/home']);
          }
        } else {
          this.message = res.message;
        }
      },
      error: (err) => {
        console.log('LOGIN ERROR', err);
        // Khara error dakhva!
        this.message = err.error?.message || 'Login Failed! Check Backend';
        alert('Login Fail: ' + this.message); // Kay problem ahe te kalel
      }
    });
  }
}