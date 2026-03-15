import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth';

import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginData = { email: '', password: '' };

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.auth.login(this.loginData).subscribe({
      next: () => {
        alert('Welcome Back!');
        this.router.navigate(['/create-product']); 
      },
      error: () => alert('Invalid Email or Password')
    });
  }
}