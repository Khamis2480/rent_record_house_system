import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Clipboard, Mail, Settings, AlertTriangle } from 'lucide-angular';
import { MaintenanceService } from '../../../services/landloard/maintenance.service';
import { MaintenanceRequest } from '../../../models/landloard/maintenance.model';
import { TenantService } from '../../../services/landloard/tenant.service';
import { Tenant } from '../../../models/landloard/tenants.model';

@Component({
  selector: 'app-maintenance',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule],
  templateUrl: './maintenance.component.html',
  styleUrls: ['./maintenance.component.css'],
})
export class MaintenanceComponent implements OnInit {
  // Lucide icons for stats section
  readonly Clipboard = Clipboard;
  readonly Mail = Mail;
  readonly Settings = Settings;
  readonly AlertTriangle = AlertTriangle;

  requests: MaintenanceRequest[] = [];
  filteredRequests: MaintenanceRequest[] = [];
  paginatedRequests: MaintenanceRequest[] = [];
  stats: any = {};

  // UI state
  isLoading = true;
  searchTerm = '';
  selectedStatus: string = 'all';
  selectedPriority: string = 'all';
  viewMode: 'grid' | 'list' = 'grid';
  showAddModal = false;
  selectedRequest: MaintenanceRequest | null = null;

  // Pagination
  currentPage = 1;
  itemsPerPage = 6;
  totalPages = 1;
  pageSizeOptions = [6, 12, 24, 48];

  // Form model
  newRequest: Partial<MaintenanceRequest> = {
    tenantName: '',
    unitNumber: '',
    issueType: 'other',
    description: '',
    priority: 'medium',
    status: 'open',
    requestedDate: new Date(),
    estimatedCost: undefined,
  };

  issueTypes = ['plumbing', 'electrical', 'hvac', 'appliance', 'structural', 'other'];
  priorities = ['low', 'medium', 'high', 'emergency'];
  statuses = ['open', 'in_progress', 'completed', 'cancelled'];

  tenants: Tenant[] = [];
  selectedTenantId: number | null = null;

  // ✅ Single constructor
  constructor(
    private maintenanceService: MaintenanceService,
    private tenantService: TenantService,
  ) {}

  // ✅ Single ngOnInit – loads both tenants and maintenance data
  ngOnInit(): void {
    this.loadTenants();
    this.loadData();
  }

  loadTenants(): void {
    this.tenantService.getTenants().subscribe((tenants) => {
      this.tenants = tenants;
    });
  }

  loadData(): void {
    this.isLoading = true;
    this.maintenanceService.getRequests().subscribe((requests) => {
      this.requests = requests;
      this.filterRequests();
      this.isLoading = false;
    });
    this.maintenanceService.getStats().subscribe((stats) => (this.stats = stats));
  }

  // Called when landlord selects a tenant from dropdown
  onTenantSelect(tenantId: number): void {
    const tenant = this.tenants.find(t => t.id === tenantId);
    if (tenant) {
      this.newRequest.tenantName = tenant.name;
      this.newRequest.unitNumber = tenant.unitNumber;
      this.selectedTenantId = tenantId;
    }
  }

  filterRequests(): void {
    this.filteredRequests = this.requests.filter((req) => {
      const matchesSearch =
        req.tenantName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        req.unitNumber.includes(this.searchTerm) ||
        req.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesStatus = this.selectedStatus === 'all' || req.status === this.selectedStatus;
      const matchesPriority =
        this.selectedPriority === 'all' || req.priority === this.selectedPriority;
      return matchesSearch && matchesStatus && matchesPriority;
    });
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredRequests.length / this.itemsPerPage);
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedRequests = this.filteredRequests.slice(start, end);
  }

  onSearchChange(): void {
    this.filterRequests();
  }
  onStatusFilterChange(): void {
    this.filterRequests();
  }
  onPriorityFilterChange(): void {
    this.filterRequests();
  }

  toggleViewMode(): void {
    this.viewMode = this.viewMode === 'grid' ? 'list' : 'grid';
  }

  // Pagination methods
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

  // Status/priority helpers
  getPriorityClass(priority: string): string {
    switch (priority) {
      case 'low': return 'priority-low';
      case 'medium': return 'priority-medium';
      case 'high': return 'priority-high';
      case 'emergency': return 'priority-emergency';
      default: return '';
    }
  }

  getPriorityIcon(priority: string): string {
    switch (priority) {
      case 'low': return 'bi bi-arrow-down-circle';
      case 'medium': return 'bi bi-dash-circle';
      case 'high': return 'bi bi-arrow-up-circle';
      case 'emergency': return 'bi bi-exclamation-triangle-fill';
      default: return '';
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'open': return 'status-open';
      case 'in_progress': return 'status-progress';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'open': return 'bi bi-envelope';
      case 'in_progress': return 'bi bi-gear';
      case 'completed': return 'bi bi-check-circle-fill';
      case 'cancelled': return 'bi bi-x-circle-fill';
      default: return '';
    }
  }

  getIssueTypeIcon(type: string): string {
    const icons: Record<string, string> = {
      plumbing: 'bi bi-droplet',
      electrical: 'bi bi-lightning-charge',
      hvac: 'bi bi-thermometer-snow',
      appliance: 'bi bi-tv',
      structural: 'bi bi-building',
      other: 'bi bi-tools',
    };
    return icons[type] || 'bi bi-tools';
  }

  formatCurrency(value?: number): string {
    if (!value) return '—';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  }

  // CRUD operations
  addRequest(): void {
    // ✅ Ensure tenant is selected and fields are present
    if (this.selectedTenantId && this.newRequest.description) {
      const request: MaintenanceRequest = {
        id: 0,
        tenantId: this.selectedTenantId,                     // ✅ required field
        tenantName: this.newRequest.tenantName!,
        unitNumber: this.newRequest.unitNumber!,
        issueType: this.newRequest.issueType as any,
        description: this.newRequest.description!,
        priority: this.newRequest.priority as any,
        status: this.newRequest.status as any,
        requestedDate: new Date(),
        estimatedCost: this.newRequest.estimatedCost,
      };
      this.maintenanceService.addRequest(request).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    } else {
      alert('Please select a tenant and enter a description.');
    }
  }

  editRequest(req: MaintenanceRequest): void {
    this.selectedRequest = { ...req };
    this.selectedTenantId = req.tenantId;
    this.showAddModal = true;
  }

  updateRequest(): void {
    if (this.selectedRequest) {
      this.maintenanceService.updateRequest(this.selectedRequest).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  deleteRequest(id: number): void {
    if (confirm('Delete this maintenance request?')) {
      this.maintenanceService.deleteRequest(id).subscribe(() => this.loadData());
    }
  }

  openModal(request?: MaintenanceRequest): void {
    if (request) {
      this.selectedRequest = request;
      this.selectedTenantId = request.tenantId;
    } else {
      this.selectedRequest = null;
      this.selectedTenantId = null;
      this.newRequest = {
        tenantName: '',
        unitNumber: '',
        issueType: 'other',
        description: '',
        priority: 'medium',
        status: 'open',
        requestedDate: new Date(),
        estimatedCost: undefined,
      };
    }
    this.showAddModal = true;
  }

  closeModal(): void {
    this.showAddModal = false;
    this.selectedRequest = null;
    this.selectedTenantId = null;
  }
}