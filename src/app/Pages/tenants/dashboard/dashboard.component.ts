import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Calendar, Wrench, Mail } from 'lucide-angular';
import { TenantDataService } from '../../../services/tenant-data.service';

@Component({
  selector: 'app-tenant-dashboard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class TenantDashboardComponent implements OnInit {
  // Lucide icons for stats section
  readonly Calendar = Calendar;
  readonly Wrench = Wrench;
  readonly Mail = Mail;

  tenantName = '';
  tenantEmail = '';
  
  // Lease info
  leaseStart = '2024-06-01';
  leaseEnd = '2025-05-31';
  monthlyRent = 750000;
  securityDeposit = 750000;
  
  // Payment info
  nextRentDue = '2025-05-01';
  nextRentAmount = 750000;
  lastPaymentDate = '2025-04-01';
  lastPaymentAmount = 750000;
  paymentStatus: 'paid' | 'pending' | 'overdue' = 'paid';
  
  // Maintenance
  openRequests = 2;
  urgentRequests = 1;
  
  // Messages
  unreadMessages = 2;
  
  // Recent payments (mock data)
  recentPayments = [
    { date: '2025-04-01', amount: 750000, status: 'Paid' },
    { date: '2025-03-01', amount: 750000, status: 'Paid' },
    { date: '2025-02-01', amount: 750000, status: 'Paid' }
  ];
  
  // Unit info
  unitNumber = 'B-204';
  address = 'Zanzibar Urban, Mangapwani';
  landlordName = 'Mr. John Landlord';
  landlordContact = '+255 123 456 789';

  constructor(private data: TenantDataService) {}

  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.tenantName = user.name || 'Tenant';
    this.tenantEmail = user.email || '';
    // Here you would call actual services to fetch real data
    this.loadTenantDashboardData();
  }

  loadTenantDashboardData() {
    // In real app, replace with API calls
    // For demo, we keep mock data
  }

  getProgressPercentage(): number {
    // Calculate lease progress (days passed / total days)
    const start = new Date(this.leaseStart);
    const end = new Date(this.leaseEnd);
    const today = new Date();
    const total = end.getTime() - start.getTime();
    const elapsed = today.getTime() - start.getTime();
    let percent = (elapsed / total) * 100;
    percent = Math.min(Math.max(percent, 0), 100);
    return Math.floor(percent);
  }

  getDaysUntilDue(): number {
    const due = new Date(this.nextRentDue);
    const today = new Date();
    const diff = due.getTime() - today.getTime();
    return Math.ceil(diff / (1000 * 3600 * 24));
  }

  payRent() {
    // Navigate to pay rent page
    console.log('Navigate to pay rent');
  }

  requestMaintenance() {
    console.log('Navigate to maintenance request');
  }
}