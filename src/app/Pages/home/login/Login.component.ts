import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './Login.component.html',
  styleUrls: ['./Login.component.css']
})
export class LoginComponent implements OnInit {
  loginData = {
    email: '',
    password: '',
    rememberMe: false
  };

  isLoading = false;
  errorMessage = '';
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.loginData.email = currentUser.email;
    }
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.loginData.email || !this.loginData.password) {
      this.errorMessage = 'Please enter both email and password';
      return;
    }

    this.isLoading = true;

    this.authService.login(this.loginData.email, this.loginData.password).subscribe({
      next: (user) => {
        if (user) {
          // ✅ Redirect only after successful login
          this.redirectByRole(user.role);
        } else {
          this.errorMessage = 'Invalid email or password';
          this.isLoading = false;
        }
      },
      error: () => {
        this.errorMessage = 'Login failed. Please try again.';
        this.isLoading = false;
      }
    });
  }

  private redirectByRole(role: 'landlord' | 'tenant'): void {
    if (role === 'landlord') {
      this.router.navigate(['/app/dashboard']);
    } else if (role === 'tenant') {
      this.router.navigate(['/tenant/dashboard']);
    } else {
      this.router.navigate(['/login']);
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  socialLogin(provider: string): void {
    console.log(`Social login with ${provider} - to be implemented`);
  }
}