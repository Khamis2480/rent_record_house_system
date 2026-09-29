import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  UserProfile,
  CompanyInfo,
  NotificationPreferences,
  SecuritySettings,
  AppSettings,
} from '../../models/landloard/settings.model';

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  private apiUrl = 'http://localhost:5000/api/settings';

  constructor(private http: HttpClient) {}

  getUserProfile(): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.apiUrl}/profile`);
  }

  updateUserProfile(profile: UserProfile): Observable<UserProfile> {
    return this.http.put<UserProfile>(`${this.apiUrl}/profile`, profile);
  }

  getCompanyInfo(): Observable<CompanyInfo> {
    return this.http.get<CompanyInfo>(`${this.apiUrl}/company`);
  }

  updateCompanyInfo(info: CompanyInfo): Observable<CompanyInfo> {
    return this.http.put<CompanyInfo>(`${this.apiUrl}/company`, info);
  }

  getNotificationPreferences(): Observable<NotificationPreferences> {
    return this.http.get<NotificationPreferences>(`${this.apiUrl}/notifications`);
  }

  updateNotificationPreferences(
    prefs: NotificationPreferences,
  ): Observable<NotificationPreferences> {
    return this.http.put<NotificationPreferences>(`${this.apiUrl}/notifications`, prefs);
  }

  getSecuritySettings(): Observable<SecuritySettings> {
    return this.http.get<SecuritySettings>(`${this.apiUrl}/security`);
  }

  updateSecuritySettings(settings: SecuritySettings): Observable<SecuritySettings> {
    return this.http.put<SecuritySettings>(`${this.apiUrl}/security`, settings);
  }

  getAppSettings(): Observable<AppSettings> {
    return this.http.get<AppSettings>(`${this.apiUrl}/app`);
  }

  updateAppSettings(settings: AppSettings): Observable<AppSettings> {
    return this.http.put<AppSettings>(`${this.apiUrl}/app`, settings);
  }

  resetAllSettings(): Observable<boolean> {
    return this.http.post<boolean>(`${this.apiUrl}/reset`, {});
  }
}
