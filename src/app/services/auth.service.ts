import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/auth';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  /**
   * Login with email and password
   */
  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { email, password }).pipe(
      tap((response: any) => {
        // Store token and user data in localStorage
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      })
    );
  }

  /**
   * Register a new landlord or tenant
   */
  register(name: string, email: string, password: string, role: 'landlord' | 'tenant'): Observable<any> {
    const payload: any = {
      fullName: name,
      email,
      password,
      role
    };
    return this.http.post(`${this.apiUrl}/register`, payload).pipe(
      tap((response: any) => {
        // Auto‑login after successful registration
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      })
    );
  }

  /**
   * Get current user from localStorage
   */
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  /**
   * Check if user is logged in (token exists)
   */
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  /**
   * Check if current user is a landlord
   */
  isLandlord(): boolean {
    const user = this.getCurrentUser();
    return user?.role === 'landlord';
  }

  /**
   * Check if current user is a tenant
   */
  isTenant(): boolean {
    const user = this.getCurrentUser();
    return user?.role === 'tenant';
  }

  /**
   * Check if current user is super admin
   */
  // isSuperAdmin(): boolean {
  //   const user = this.getCurrentUser();
  //   return user?.role === 'super_admin';
  // }

  /**
   * Get the stored JWT token
   */
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  /**
   * Logout – clear storage and redirect to login
   */
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}