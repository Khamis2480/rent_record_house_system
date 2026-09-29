import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TenantDataService } from '../../../services/tenant-data.service';

@Component({
  selector: 'app-my-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.css'],
})
export class MyProfileComponent implements OnInit {
  profile = {
    name: '',
    email: '',
    phone: '',
    address: '',
    emergencyContact: '',
    avatar: '',
  };
  isLoading = true;
  isSaving = false;
  errorMessage = '';
  successMessage = '';
  editMode = false;

  constructor(private tenantDataService: TenantDataService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.isLoading = true;
    // Mock data – replace with real service call
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      this.profile = {
        name: user.name || 'Jane Tenant',
        email: user.email || 'jane@example.com',
        phone: '+255 123 456 789',
        address: 'Mangapwani, Zanzibar',
        emergencyContact: '+255 987 654 321',
        avatar:
          user.avatar ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'Jane Tenant')}&background=667eea&color=fff`,
      };
    } catch (err) {
      this.errorMessage = 'Failed to load profile.';
    } finally {
      this.isLoading = false;
    }
  }

  saveProfile(): void {
    if (!this.profile.name || !this.profile.email) {
      this.errorMessage = 'Name and email are required.';
      return;
    }
    this.isSaving = true;
    this.errorMessage = '';
    this.successMessage = '';

    // Mock save – replace with API call
    setTimeout(() => {
      // Update local storage user
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      user.name = this.profile.name;
      user.email = this.profile.email;
      localStorage.setItem('user', JSON.stringify(user));

      this.successMessage = 'Profile updated successfully!';
      this.isSaving = false;
      this.editMode = false;
      // Reload avatar if name changed
      this.profile.avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(this.profile.name)}&background=667eea&color=fff`;
    }, 800);
  }

  cancelEdit(): void {
    this.loadProfile();
    this.editMode = false;
    this.errorMessage = '';
    this.successMessage = '';
  }
}
