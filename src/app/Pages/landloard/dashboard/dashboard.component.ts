import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Building2, Users, DollarSign, TriangleAlert, CalendarDays, Search, Plus, Wrench, FileText } from 'lucide-angular';
import { TenantService } from '../../../services/landloard/tenant.service';
import { Tenant } from '../../../models/landloard/tenants.model';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  // Expose Math to template
  Math = Math;

  // Lucide icons
  readonly Building2 = Building2;
  readonly Users = Users;
  readonly DollarSign = DollarSign;
  readonly TriangleAlert = TriangleAlert;
  readonly CalendarDays = CalendarDays;
  readonly Search = Search;
  readonly Plus = Plus;
  readonly Wrench = Wrench;
  readonly FileText = FileText;

  // Data
  tenants: Tenant[] = [];
  recentPayments: any[] = [];
  upcomingPayments: any[] = [];
  stats: any = {};
  userName = '';

  // UI state
  isLoading = true;
  currentDate = new Date();
  searchTerm = '';

  // Chart data
  monthlyRevenue: number[] = [24500, 24800, 25100, 25400, 25700, 26000];
  months: string[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  constructor(
    private tenantService: TenantService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
    this.userName = this.authService.getCurrentUser()?.name || 'User';
  }

  loadDashboardData(): void {
    this.isLoading = true;

    this.tenantService.getTenants().subscribe((tenants: Tenant[]) => {
      this.tenants = tenants;
      this.loadRecentPayments();
      this.loadUpcomingPayments();
      this.calculateStats();
      this.isLoading = false;
    });

    this.tenantService.getDashboardStats().subscribe((stats: any) => {
      this.stats = { ...this.stats, ...stats };
    });
  }

  calculateStats(): void {
    // Compute latePayments from tenants if not provided by service
    const latePayments = this.tenants.filter(t => t.status === 'late').length;
    this.stats = {
      ...this.stats,
      latePayments: this.stats.latePayments ?? latePayments,
      totalProperties: this.stats.totalUnits || this.stats.totalProperties || 0,
      totalUnits: this.stats.totalUnits || 0,
      activeTenants: this.stats.activeTenants || this.tenants.filter(t => t.status === 'active').length,
      monthlyRent: this.stats.monthlyRent || this.tenants.reduce((sum, t) => sum + t.monthlyRent, 0),
    };
  }

  loadRecentPayments(): void {
    this.recentPayments = [
      { tenant: 'John Doe', unit: '101', amount: 1200, date: '2024-04-01', status: 'paid', method: 'Credit Card' },
      { tenant: 'Jane Smith', unit: '102', amount: 1500, date: '2024-04-02', status: 'paid', method: 'Bank Transfer' },
      { tenant: 'Robert Johnson', unit: '201', amount: 950, date: '2024-04-03', status: 'paid', method: 'Cash' },
      { tenant: 'Sarah Williams', unit: '202', amount: 1800, date: '2024-03-28', status: 'late', method: 'Pending' },
    ];
  }

  loadUpcomingPayments(): void {
    this.upcomingPayments = [
      { tenant: 'Michael Brown', unit: '301', amount: 2100, dueDate: '2024-05-01', status: 'upcoming' },
      { tenant: 'Emily Davis', unit: '302', amount: 1650, dueDate: '2024-05-01', status: 'upcoming' },
      { tenant: 'David Wilson', unit: '401', amount: 1950, dueDate: '2024-05-05', status: 'upcoming' },
    ];
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'active': return 'status-active';
      case 'late': return 'status-late';
      case 'inactive': return 'status-inactive';
      default: return '';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'active': return '●';
      case 'late': return '⚠️';
      case 'inactive': return '○';
      default: return '';
    }
  }

  getPaymentStatusClass(status: string): string {
    switch (status) {
      case 'paid': return 'payment-paid';
      case 'late': return 'payment-late';
      case 'upcoming': return 'payment-upcoming';
      default: return '';
    }
  }

  getProgressPercentage(): number {
    const totalUnits = this.stats.totalUnits || 1;
    const active = this.stats.activeTenants || 0;
    return (active / totalUnits) * 100;
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const header = document.querySelector('.dashboard-header');
    if (header) {
      window.pageYOffset > 100 ? header.classList.add('scrolled') : header.classList.remove('scrolled');
    }
  }
}