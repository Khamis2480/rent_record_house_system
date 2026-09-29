export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  role: string;
  avatar?: string;
}

export interface CompanyInfo {
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  email: string;
  website: string;
  taxId: string;
}

export interface NotificationPreferences {
  emailNotifications: boolean;
  paymentReminders: boolean;
  maintenanceAlerts: boolean;
  leaseRenewals: boolean;
  marketingEmails: boolean;
}

export interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number; // minutes
  loginAlerts: boolean;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  language: string;
  dateFormat: string;
  currency: string;
  itemsPerPage: number;
}
