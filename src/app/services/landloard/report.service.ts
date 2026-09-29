import { Injectable } from '@angular/core';
import { Observable, forkJoin, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { TenantService } from './tenant.service';
import { PropertyService } from './property.service';
import { LeaseService } from './lease.service';
import { MaintenanceService } from './maintenance.service';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  constructor(
    private tenantService: TenantService,
    private propertyService: PropertyService,
    private leaseService: LeaseService,
    private maintenanceService: MaintenanceService
  ) {}

  getDashboardReports(): Observable<any> {
    return forkJoin({
      properties: this.propertyService.getProperties(),
      tenants: this.tenantService.getTenants(),
      leases: this.leaseService.getLeases(),
      maintenance: this.maintenanceService.getRequests()
    }).pipe(
      map(({ properties, tenants, leases, maintenance }) => {
        const totalUnits = properties.reduce((sum, p) => sum + p.units, 0);
        const occupiedUnits = properties.reduce((sum, p) => sum + p.occupiedUnits, 0);
        const occupancyRate = totalUnits ? (occupiedUnits / totalUnits) * 100 : 0;

        const activeLeases = leases.filter(l => l.status === 'active' || l.status === 'expiring_soon');
        const totalMonthlyRevenue = activeLeases.reduce((sum, l) => sum + l.monthlyRent, 0);
        const totalSecurityDeposits = activeLeases.reduce((sum, l) => sum + l.securityDeposit, 0);
        const estimatedMaintenanceCost = maintenance.reduce((sum, m) => sum + (m.estimatedCost || 0), 0);

        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        const rentCollectionData = months.map((month, idx) => {
          const expected = totalMonthlyRevenue;
          const collected = Math.round(expected * (0.9 + (idx * 0.02)));
          const late = Math.round(expected * 0.05);
          return { month, expected, collected, late };
        });

        const propertyPerformance = properties.map(p => ({
          propertyName: p.name,
          occupancyRate: (p.occupiedUnits / p.units) * 100,
          monthlyRevenue: p.monthlyRent,
          maintenanceRequests: 0   // per‑property breakdown not implemented
        }));

        const today = new Date();
        const next30Days = new Date(today);
        next30Days.setDate(today.getDate() + 30);
        const upcomingRenewals = leases.filter(l => {
          const end = new Date(l.endDate);
          return (l.status === 'active' || l.status === 'expiring_soon') && end >= today && end <= next30Days;
        });

        return {
          totalProperties: properties.length,
          totalUnits,
          occupiedUnits,
          occupancyRate,
          totalMonthlyRevenue,
          totalSecurityDeposits,
          estimatedMaintenanceCost,
          rentCollectionData,
          propertyPerformance,
          upcomingRenewals,
          activeLeasesCount: activeLeases.length,
          openMaintenance: maintenance.filter(m => m.status === 'open' || m.status === 'in_progress').length
        };
      })
    );
  }

  exportToCSV(data: any[], filename: string): void {
    if (!data.length) return;
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(row => Object.values(row).join(',')).join('\n');
    const csv = `${headers}\n${rows}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }
}