import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lease } from '../../models/landloard/lease.model';

@Injectable({
  providedIn: 'root'
})
export class LeaseService {
  private apiUrl = 'http://localhost:5000/api/leases';

  constructor(private http: HttpClient) {}

  getLeases(): Observable<Lease[]> {
    return this.http.get<Lease[]>(this.apiUrl);
  }

  getLeaseById(id: number): Observable<Lease> {
    return this.http.get<Lease>(`${this.apiUrl}/${id}`);
  }

  addLease(lease: Lease): Observable<Lease> {
    return this.http.post<Lease>(this.apiUrl, lease);
  }

  updateLease(lease: Lease): Observable<Lease> {
    return this.http.put<Lease>(`${this.apiUrl}/${lease.id}`, lease);
  }

  deleteLease(id: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/${id}`);
  }

  getStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats`);
  }
}