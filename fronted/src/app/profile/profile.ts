import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {

  user: any = null;

  editMode = false;
  changePasswordMode = false;
  message = '';

  oldPassword = '';
  newPassword = '';
  confirmNewPassword = '';

  constructor(private router: Router) { }

  ngOnInit() {
    this.user = JSON.parse(
      localStorage.getItem('greenHeavenUser') || 'null'
    );
  }

  editProfile() {
    this.editMode = true;
    this.message = '';
  }

  saveProfile() {
    if (!this.user.name || !this.user.email) {
      this.message = 'Please fill all details!';
      return;
    }

    localStorage.setItem(
      'greenHeavenUser',
      JSON.stringify(this.user)
    );

    this.editMode = false;
    this.message = 'Profile Updated Successfully! 🌿';
  }

  showChangePassword() {
    this.changePasswordMode = true;
    this.message = '';
  }

  changePassword() {

    if (this.oldPassword !== this.user.password) {
      this.message = 'Old Password is Incorrect!';
      return;
    }

    if (this.newPassword.length < 6) {
      this.message = 'New Password must be at least 6 characters!';
      return;
    }

    if (this.newPassword !== this.confirmNewPassword) {
      this.message = 'New Passwords do not match!';
      return;
    }

    this.user.password = this.newPassword;

    localStorage.setItem(
      'greenHeavenUser',
      JSON.stringify(this.user)
    );

    this.oldPassword = '';
    this.newPassword = '';
    this.confirmNewPassword = '';

    this.changePasswordMode = false;
    this.message = 'Password Changed Successfully! 🌿';
  }

  logout() {
    localStorage.removeItem('greenHeavenLoggedIn');
    alert('Logout Successful! 🌿');
    this.router.navigate(['/login']);
  }
}