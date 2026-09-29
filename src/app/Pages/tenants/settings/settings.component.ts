import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TenantDataService } from '../../../services/tenant-data.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
})
export class SettingsComponent implements OnInit {
  // Notification preferences
  notifications = {
    emailRentReminders: true,
    emailMaintenanceUpdates: true,
    emailPromotions: false,
    smsAlerts: true,
  };

  // Privacy settings
  privacy = {
    shareContactWithLandlord: true,
    showProfilePublic: false,
  };

  // Password change
  passwordData = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  };

  // UI state
  isLoading = false;
  isSaving = false;
  isChangingPassword = false;
  successMessage = '';
  errorMessage = '';
  passwordMessage = '';

  constructor(private tenantDataService: TenantDataService) {}

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    // In real app, load from backend or localStorage
    const savedNotifications = localStorage.getItem('tenant_notifications');
    if (savedNotifications) {
      try {
        this.notifications = JSON.parse(savedNotifications);
      } catch (e) {}
    }
    const savedPrivacy = localStorage.getItem('tenant_privacy');
    if (savedPrivacy) {
      try {
        this.privacy = JSON.parse(savedPrivacy);
      } catch (e) {}
    }
  }

  saveNotifications(): void {
    this.isSaving = true;
    setTimeout(() => {
      localStorage.setItem('tenant_notifications', JSON.stringify(this.notifications));
      this.successMessage = 'Notification preferences saved.';
      setTimeout(() => (this.successMessage = ''), 3000);
      this.isSaving = false;
    }, 500);
  }

  savePrivacy(): void {
    this.isSaving = true;
    setTimeout(() => {
      localStorage.setItem('tenant_privacy', JSON.stringify(this.privacy));
      this.successMessage = 'Privacy settings saved.';
      setTimeout(() => (this.successMessage = ''), 3000);
      this.isSaving = false;
    }, 500);
  }

  requestDeletion(): void {
    const confirmed = confirm(
      'Are you sure you want to request account deletion? This action cannot be undone.',
    );
    if (confirmed) {
      alert('Deletion request submitted. Our support team will contact you.');
    }
  }

  changePassword(): void {
    this.passwordMessage = '';
    if (
      !this.passwordData.currentPassword ||
      !this.passwordData.newPassword ||
      !this.passwordData.confirmPassword
    ) {
      this.passwordMessage = 'All fields are required.';
      return;
    }
    if (this.passwordData.newPassword !== this.passwordData.confirmPassword) {
      this.passwordMessage = 'New password and confirmation do not match.';
      return;
    }
    if (this.passwordData.newPassword.length < 6) {
      this.passwordMessage = 'Password must be at least 6 characters.';
      return;
    }

    this.isChangingPassword = true;
    // Mock API call – replace with actual password update
    setTimeout(() => {
      // Simulate success (check current password mock: 'pass123')
      if (this.passwordData.currentPassword !== 'pass123') {
        this.passwordMessage = 'Current password is incorrect.';
        this.isChangingPassword = false;
        return;
      }
      this.passwordMessage = 'Password changed successfully!';
      this.passwordData = { currentPassword: '', newPassword: '', confirmPassword: '' };
      this.isChangingPassword = false;
      setTimeout(() => (this.passwordMessage = ''), 3000);
    }, 1000);
  }

  clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.passwordMessage = '';
  }
}
