import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  registerData = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'tenant' as 'landlord' | 'tenant',
    rememberMe: false,
  };

  isLoading = false;
  errorMessage = '';
  showPassword = false;
  showConfirmPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onSubmit(): void {
    this.errorMessage = '';

    // Validation
    if (!this.registerData.name.trim()) {
      this.errorMessage = 'Full name is required';
      return;
    }
    if (!this.registerData.email.match(/^\S+@\S+\.\S+$/)) {
      this.errorMessage = 'Please enter a valid email address';
      return;
    }
    if (this.registerData.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters';
      return;
    }
    if (this.registerData.password !== this.registerData.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    this.isLoading = true;

    this.authService
      .register(
        this.registerData.name,
        this.registerData.email,
        this.registerData.password,
        this.registerData.role,
      )
      .subscribe({
        next: (response) => {
          if (response && response.user) {
            // Auto‑login after registration
            if (this.registerData.rememberMe) {
              localStorage.setItem('rememberMe', 'true');
            }
            // Redirect based on role
            if (response.user.role === 'landlord') {
              this.router.navigate(['/app/dashboard']);
            } else {
              this.router.navigate(['/tenant/dashboard']);
            }
          } else {
            this.errorMessage = 'Registration failed. Email may already exist.';
            this.isLoading = false;
          }
        },
        error: () => {
          this.errorMessage = 'Registration failed. Please try again.';
          this.isLoading = false;
        },
      });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
}
