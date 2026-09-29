import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✅ Import FormsModule
import { RouterModule } from '@angular/router';
import { TenantDataService } from '../../../services/tenant-data.service';

@Component({
  selector: 'app-payment-history',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], // ✅ Add FormsModule here
  templateUrl: './payment-history.component.html',
  styleUrls: ['./payment-history.component.css']
})
export class PaymentHistoryComponent implements OnInit {
  payments: any[] = [];
  isLoading = false;
  errorMessage = '';
  
  totalPaid = 0;
  totalTransactions = 0;
  lastPaymentDate = '';
  averageRent = 0;

  filterStatus = 'all';
  filterYear = 'all';
  availableYears: string[] = [];

  constructor(private tenantDataService: TenantDataService) {}

  ngOnInit(): void {
    this.loadPaymentHistory();
  }

  loadPaymentHistory(): void {
    this.isLoading = true;
    this.errorMessage = '';

    // Replace mock data with service call when backend is ready
    try {
      this.payments = [
        {
          id: 1,
          date: '2025-05-01',
          description: 'Rent Payment - May 2025',
          amount: 750000,
          method: 'mobile',
          status: 'paid',
          receiptUrl: '/tenant/receipts/1'
        },
        {
          id: 2,
          date: '2025-04-01',
          description: 'Rent Payment - April 2025',
          amount: 750000,
          method: 'card',
          status: 'paid',
          receiptUrl: '/tenant/receipts/2'
        },
        {
          id: 3,
          date: '2025-03-01',
          description: 'Rent Payment - March 2025',
          amount: 750000,
          method: 'mobile',
          status: 'paid',
          receiptUrl: '/tenant/receipts/3'
        },
        {
          id: 4,
          date: '2025-02-01',
          description: 'Rent Payment - February 2025',
          amount: 750000,
          method: 'bank',
          status: 'paid',
          receiptUrl: '/tenant/receipts/4'
        },
        {
          id: 5,
          date: '2025-01-01',
          description: 'Rent Payment - January 2025',
          amount: 750000,
          method: 'mobile',
          status: 'paid',
          receiptUrl: '/tenant/receipts/5'
        }
      ];
      this.calculateSummary();
    } catch (err) {
      this.errorMessage = 'Failed to load payment history.';
    } finally {
      this.isLoading = false;
    }
  }

  calculateSummary(): void {
    const paidPayments = this.payments.filter(p => p.status === 'paid');
    this.totalPaid = paidPayments.reduce((sum, p) => sum + p.amount, 0);
    this.totalTransactions = this.payments.length;
    if (paidPayments.length > 0) {
      const last = paidPayments.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
      this.lastPaymentDate = last.date;
    }
    this.averageRent = Math.round(this.totalPaid / (paidPayments.length || 1));
    const years = this.payments.map(p => new Date(p.date).getFullYear().toString());
    this.availableYears = [...new Set(years)].sort().reverse();
  }

  getFilteredPayments(): any[] {
    let filtered = [...this.payments];
    if (this.filterStatus !== 'all') {
      filtered = filtered.filter(p => p.status === this.filterStatus);
    }
    if (this.filterYear !== 'all') {
      filtered = filtered.filter(p => new Date(p.date).getFullYear().toString() === this.filterYear);
    }
    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'paid': return 'status-paid';
      case 'pending': return 'status-pending';
      case 'failed': return 'status-failed';
      default: return '';
    }
  }

  getStatusIcon(status: string): string {
    switch(status) {
      case 'paid': return 'bi-check-circle-fill';
      case 'pending': return 'bi-hourglass-split';
      case 'failed': return 'bi-x-circle-fill';
      default: return '';
    }
  }

  getMethodIcon(method: string): string {
    switch(method) {
      case 'card': return 'bi-credit-card';
      case 'mobile': return 'bi-phone';
      case 'bank': return 'bi-bank';
      default: return 'bi-cash';
    }
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  resetFilters(): void {
    this.filterStatus = 'all';
    this.filterYear = 'all';
  }
}