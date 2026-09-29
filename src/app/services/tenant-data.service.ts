import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class TenantDataService {
  private apiUrl = 'http://localhost:5000/api/tenant';

  constructor(
    private auth: AuthService,
    private http: HttpClient
  ) {}

  private getTenantId(): number {
    const user = this.auth.getCurrentUser();
    if (user?.role === 'tenant' && user.tenantId) return user.tenantId;
    throw new Error('Not a tenant or missing tenantId');
  }

  getMyLease(): Observable<any> {
    const tenantId = this.getTenantId();
    return this.http.get<any>(`${this.apiUrl}/lease/${tenantId}`);
  }

  getMyPayments(): Observable<any[]> {
    const tenantId = this.getTenantId();
    return this.http.get<any[]>(`${this.apiUrl}/payments/${tenantId}`);
  }

  getMyMaintenanceRequests(): Observable<any[]> {
    const tenantId = this.getTenantId();
    return this.http.get<any[]>(`${this.apiUrl}/maintenance/${tenantId}`);
  }

  getUnitDetails(tenantId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/unit/${tenantId}`);
  }

  // --- Conversation / Messages ---

  getConversations(): Observable<any[]> {
    const tenantId = this.getTenantId();
    return this.http.get<any[]>(`${this.apiUrl}/conversations/${tenantId}`);
  }

  getMessages(conversationId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/conversations/${conversationId}/messages`);
  }

  sendMessage(conversationId: number, text: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/conversations/${conversationId}/messages`, { text });
  }

  markAsRead(conversationId: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/conversations/${conversationId}/read`, {});
  }
}
