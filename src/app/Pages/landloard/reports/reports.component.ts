import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Building, DoorClosed, Users, DollarSign } from 'lucide-angular';
import { ReportService } from '../../../services/landloard/report.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css'],
})
export class ReportsComponent implements OnInit {
  // Lucide icons for KPI section
  readonly Building = Building;
  readonly DoorClosed = DoorClosed;
  readonly Users = Users;
  readonly DollarSign = DollarSign;

  reportData: any = null;
  isLoading = true;
  selectedReportType: string = 'overview';
  dateRange: string = 'last6months';

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.isLoading = true;
    this.reportService.getDashboardReports().subscribe((data) => {
      this.reportData = data;
      this.isLoading = false;
    });
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  }

  exportFinancialSummary(): void {
    if (!this.reportData) return;
    const summary = [
      { Metric: 'Total Properties', Value: this.reportData.totalProperties },
      { Metric: 'Total Units', Value: this.reportData.totalUnits },
      { Metric: 'Occupied Units', Value: this.reportData.occupiedUnits },
      { Metric: 'Occupancy Rate', Value: `${this.reportData.occupancyRate.toFixed(1)}%` },
      {
        Metric: 'Monthly Revenue',
        Value: this.formatCurrency(this.reportData.totalMonthlyRevenue),
      },
      {
        Metric: 'Security Deposits Held',
        Value: this.formatCurrency(this.reportData.totalSecurityDeposits),
      },
      {
        Metric: 'Est. Maintenance Cost',
        Value: this.formatCurrency(this.reportData.estimatedMaintenanceCost),
      },
      { Metric: 'Open Maintenance Requests', Value: this.reportData.openMaintenance },
    ];
    this.reportService.exportToCSV(summary, 'financial_summary');
  }

  exportRentCollection(): void {
    if (!this.reportData) return;
    this.reportService.exportToCSV(this.reportData.rentCollectionData, 'rent_collection');
  }

  exportPropertyPerformance(): void {
    if (!this.reportData) return;
    this.reportService.exportToCSV(this.reportData.propertyPerformance, 'property_performance');
  }

  getBarWidth(percentage: number): string {
    return `${Math.min(100, percentage)}%`;
  }
}
