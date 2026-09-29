import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, FileText, CheckCircle, AlertTriangle, DollarSign } from 'lucide-angular';
import { LeaseService } from '../../../services/landloard/lease.service';
import { Lease } from '../../../models/landloard/lease.model';

@Component({
  selector: 'app-leases',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule],
  templateUrl: './leases.component.html',
  styleUrls: ['./leases.component.css'],
})
export class LeasesComponent implements OnInit {
  // Lucide icons for stats section
  readonly FileText = FileText;
  readonly CheckCircle = CheckCircle;
  readonly AlertTriangle = AlertTriangle;
  readonly DollarSign = DollarSign;

  leases: Lease[] = [];
  filteredLeases: Lease[] = [];
  paginatedLeases: Lease[] = [];
  stats: any = {};

  isLoading = true;
  searchTerm = '';
  selectedStatus: string = 'all';
  viewMode: 'grid' | 'list' = 'grid';
  showAddModal = false;
  selectedLease: Lease | null = null;

  currentPage = 1;
  itemsPerPage = 6;
  totalPages = 1;
  pageSizeOptions = [6, 12, 24, 48];

  statuses = ['active', 'expiring_soon', 'expired', 'terminated'];

  newLease: Partial<Lease> = {
    tenantName: '',
    tenantEmail: '',
    tenantPhone: '',
    propertyName: '',
    unitNumber: '',
    startDate: new Date(),
    endDate: new Date(),
    monthlyRent: 0,
    securityDeposit: 0,
    status: 'active',
    documents: [],
    notes: '',
    renewalOption: false,
  };

  constructor(private leaseService: LeaseService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.leaseService.getLeases().subscribe((leases) => {
      this.leases = leases;
      this.filterLeases();
      this.isLoading = false;
    });
    this.leaseService.getStats().subscribe((stats) => (this.stats = stats));
  }

  filterLeases(): void {
    this.filteredLeases = this.leases.filter((lease) => {
      const matchesSearch =
        lease.tenantName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        lease.propertyName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        lease.unitNumber.includes(this.searchTerm);
      const matchesStatus = this.selectedStatus === 'all' || lease.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredLeases.length / this.itemsPerPage);
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedLeases = this.filteredLeases.slice(start, end);
  }

  onSearchChange(): void {
    this.filterLeases();
  }
  onStatusFilterChange(): void {
    this.filterLeases();
  }
  toggleViewMode(): void {
    this.viewMode = this.viewMode === 'grid' ? 'list' : 'grid';
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }
  previousPage(): void {
    this.goToPage(this.currentPage - 1);
  }
  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }
  firstPage(): void {
    this.goToPage(1);
  }
  lastPage(): void {
    this.goToPage(this.totalPages);
  }
  onItemsPerPageChange(): void {
    this.currentPage = 1;
    this.updatePagination();
  }

  getPageNumbers(): number[] {
    const maxVisible = 5;
    let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(this.totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1);
    const pages = [];
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'active':
        return 'status-active';
      case 'expiring_soon':
        return 'status-expiring';
      case 'expired':
        return 'status-expired';
      case 'terminated':
        return 'status-terminated';
      default:
        return '';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'active':
        return 'bi bi-check-circle-fill';
      case 'expiring_soon':
        return 'bi bi-exclamation-triangle-fill';
      case 'expired':
        return 'bi bi-x-circle-fill';
      case 'terminated':
        return 'bi bi-ban-fill';
      default:
        return '';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  }

  daysRemaining(endDate: Date): number {
    const today = new Date();
    const end = new Date(endDate);
    const diff = Math.ceil((end.getTime() - today.getTime()) / (1000 * 3600 * 24));
    return diff;
  }

  addLease(): void {
    if (this.newLease.tenantName && this.newLease.propertyName && this.newLease.monthlyRent) {
      const lease: Lease = {
        id: 0,
        tenantName: this.newLease.tenantName!,
        tenantEmail: this.newLease.tenantEmail!,
        tenantPhone: this.newLease.tenantPhone!,
        propertyName: this.newLease.propertyName!,
        unitNumber: this.newLease.unitNumber!,
        startDate: this.newLease.startDate!,
        endDate: this.newLease.endDate!,
        monthlyRent: this.newLease.monthlyRent!,
        securityDeposit: this.newLease.securityDeposit!,
        status: this.newLease.status as any,
        documents: [],
        notes: this.newLease.notes,
        renewalOption: this.newLease.renewalOption || false,
        createdAt: new Date(),
      };
      this.leaseService.addLease(lease).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  editLease(lease: Lease): void {
    this.selectedLease = { ...lease };
    this.showAddModal = true;
  }

  updateLease(): void {
    if (this.selectedLease) {
      this.leaseService.updateLease(this.selectedLease).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  deleteLease(id: number): void {
    if (confirm('Delete this lease agreement? This action cannot be undone.')) {
      this.leaseService.deleteLease(id).subscribe(() => this.loadData());
    }
  }

  openModal(lease?: Lease): void {
    if (lease) {
      this.selectedLease = lease;
    } else {
      this.selectedLease = null;
      this.newLease = {
        tenantName: '',
        tenantEmail: '',
        tenantPhone: '',
        propertyName: '',
        unitNumber: '',
        startDate: new Date(),
        endDate: new Date(),
        monthlyRent: 0,
        securityDeposit: 0,
        status: 'active',
        documents: [],
        notes: '',
        renewalOption: false,
      };
    }
    this.showAddModal = true;
  }

  closeModal(): void {
    this.showAddModal = false;
    this.selectedLease = null;
  }
}
