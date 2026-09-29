import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SettingsService } from '../../../services/landloard/settings.service';
import {
  UserProfile,
  CompanyInfo,
  NotificationPreferences,
  SecuritySettings,
  AppSettings,
} from '../../../models/landloard/settings.model';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
})
export class SettingsComponent implements OnInit {
  activeTab: 'profile' | 'company' | 'notifications' | 'security' | 'appearance' = 'profile';

  userProfile: UserProfile = {} as UserProfile;
  companyInfo: CompanyInfo = {} as CompanyInfo;
  notificationPrefs: NotificationPreferences = {} as NotificationPreferences;
  securitySettings: SecuritySettings = {} as SecuritySettings;
  appSettings: AppSettings = {} as AppSettings;

  isLoading = true;
  saveSuccess = false;
  saveMessage = '';

  languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
  ];

  dateFormats = [
    { value: 'MM/dd/yyyy', label: 'MM/DD/YYYY' },
    { value: 'dd/MM/yyyy', label: 'DD/MM/YYYY' },
    { value: 'yyyy-MM-dd', label: 'YYYY-MM-DD' },
  ];

  currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  ];

  sessionTimeouts = [15, 30, 45, 60, 90, 120];

  constructor(private settingsService: SettingsService) {}

  ngOnInit(): void {
    this.loadAllSettings();
  }

  loadAllSettings(): void {
    this.isLoading = true;
    this.settingsService.getUserProfile().subscribe((profile) => {
      this.userProfile = profile;
    });
    this.settingsService.getCompanyInfo().subscribe((info) => {
      this.companyInfo = info;
    });
    this.settingsService.getNotificationPreferences().subscribe((prefs) => {
      this.notificationPrefs = prefs;
    });
    this.settingsService.getSecuritySettings().subscribe((settings) => {
      this.securitySettings = settings;
    });
    this.settingsService.getAppSettings().subscribe((settings) => {
      this.appSettings = settings;
      this.isLoading = false;
    });
  }

  saveProfile(): void {
    this.settingsService.updateUserProfile(this.userProfile).subscribe(() => {
      this.showSuccess('Profile updated successfully');
    });
  }

  saveCompany(): void {
    this.settingsService.updateCompanyInfo(this.companyInfo).subscribe(() => {
      this.showSuccess('Company information updated');
    });
  }

  saveNotifications(): void {
    this.settingsService.updateNotificationPreferences(this.notificationPrefs).subscribe(() => {
      this.showSuccess('Notification preferences saved');
    });
  }

  saveSecurity(): void {
    this.settingsService.updateSecuritySettings(this.securitySettings).subscribe(() => {
      this.showSuccess('Security settings updated');
    });
  }

  saveAppearance(): void {
    this.settingsService.updateAppSettings(this.appSettings).subscribe(() => {
      this.showSuccess('Appearance settings saved');
    });
  }

  resetAll(): void {
    if (confirm('Are you sure you want to reset all settings to default? This cannot be undone.')) {
      this.settingsService.resetAllSettings().subscribe(() => {
        this.loadAllSettings();
        this.showSuccess('All settings have been reset to default');
      });
    }
  }

  showSuccess(message: string): void {
    this.saveSuccess = true;
    this.saveMessage = message;
    setTimeout(() => {
      this.saveSuccess = false;
      this.saveMessage = '';
    }, 3000);
  }

  setActiveTab(tab: any): void {
    this.activeTab = tab;
  }
}
