import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HttpClientModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {

  name = '';
  email = '';
  mobile = '';
  password = '';
  confirmPassword = '';
  message = '';

  constructor(private router: Router, private http: HttpClient) { }

  registerUser() {

    if (
      !this.name ||
      !this.email ||
      !this.mobile ||
      !this.password ||
      !this.confirmPassword
    ) {
      this.message = 'Please fill all details!';
      return;
    }

    if (!/^[0-9]{10}$/.test(this.mobile)) {
      this.message = 'Please enter a valid 10-digit mobile number!';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match!';
      return;
    }

    const user = {
      name: this.name,
      email: this.email,
      mobile: this.mobile,
      password: this.password
    };

    // HECH BADAL AAHE - localStorage chya jagi Backend la pathavtoy
    this.http.post('http://localhost:5000/api/users/register', user).subscribe({
      next: (res: any) => {
        alert('Registration Successful! 🌿');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.message = err.error.message || 'Registration Failed!';
        console.log(err);
      }
    });
  }
}