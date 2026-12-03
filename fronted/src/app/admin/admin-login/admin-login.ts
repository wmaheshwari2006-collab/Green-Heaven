import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css'
})
export class AdminLogin {

  email = 'admin@greenheaven.com';
  password = '';

  constructor(private router: Router) { }

  login() {

    if (
      this.email.trim().toLowerCase() === 'admin@greenheaven.com' &&
      this.password === 'admin123'
    ) {

      localStorage.setItem('isAdmin', 'true');

      this.router.navigate(['/admin/dashboard']);

    } else {

      alert('Invalid Admin Email or Password!');

    }
  }
}