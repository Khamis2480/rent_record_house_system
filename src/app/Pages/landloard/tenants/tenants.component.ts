import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import {
  LucideAngularModule,
  Users,
  Building2,
  DollarSign,
  AlertTriangle,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
} from 'lucide-angular';

import { TenantService } from '../../../services/landloard/tenant.service';
import { Tenant } from '../../../models/landloard/tenants.model';

@Component({
  selector: 'app-tenants',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule],
  templateUrl: './tenants.component.html',
  styleUrls: ['./tenants.component.css'],
})
export class TenantsComponent implements OnInit {
  // Lucide Icons
  readonly UsersIcon = Users;
  readonly Building2Icon = Building2;
  readonly DollarSignIcon = DollarSign;
  readonly AlertTriangleIcon = AlertTriangle;
  readonly SearchIcon = Search;
  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly Trash2Icon = Trash2;
  readonly XIcon = X;

  // Data properties
  tenants: Tenant[] = [];
  filteredTenants: Tenant[] = [];
  stats: any = {};

  // UI state properties
  searchTerm: string = '';
  statusFilter: string = 'all';
  showAddModal = false;
  selectedTenant: Tenant | null = null;

  // Form properties
  newTenant: Partial<Tenant> = {
    name: '',
    email: '',
    phone: '',
    unitNumber: '',
    monthlyRent: 0,
    status: 'active',
  };

  constructor(private tenantService: TenantService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.tenantService.getTenants().subscribe((tenants: Tenant[]) => {
      this.tenants = tenants;
      this.filterTenants();
    });

    this.tenantService.getDashboardStats().subscribe((stats: any) => {
      this.stats = stats;
    });
  }

  filterTenants(): void {
    this.filteredTenants = this.tenants.filter((tenant: Tenant) => {
      const matchesSearch =
        tenant.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        tenant.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        tenant.unitNumber.includes(this.searchTerm);

      const matchesStatus = this.statusFilter === 'all' || tenant.status === this.statusFilter;

      return matchesSearch && matchesStatus;
    });
  }

  onSearchChange(): void {
    this.filterTenants();
  }

  onStatusFilterChange(): void {
    this.filterTenants();
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'active':
        return 'status-active';

      case 'late':
        return 'status-late';

      case 'inactive':
        return 'status-inactive';

      default:
        return '';
    }
  }

  addTenant(): void {
    if (this.newTenant.name && this.newTenant.email) {
      const tenant: Tenant = {
        id: 0,
        name: this.newTenant.name!,
        email: this.newTenant.email!,
        phone: this.newTenant.phone || '',
        unitNumber: this.newTenant.unitNumber || '',
        monthlyRent: this.newTenant.monthlyRent || 0,
        status: this.newTenant.status as 'active' | 'late' | 'inactive',
        leaseStart: new Date(),
        leaseEnd: new Date(),
        avatar: `https://ui-avatars.com/api/?name=${this.newTenant.name}&background=0f4c81&color=fff`,
      };

      this.tenantService.addTenant(tenant).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  editTenant(tenant: Tenant): void {
    this.selectedTenant = { ...tenant };
    this.showAddModal = true;
  }

  updateTenant(): void {
    if (this.selectedTenant) {
      this.tenantService.updateTenant(this.selectedTenant).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  deleteTenant(id: number): void {
    if (confirm('Are you sure you want to delete this tenant?')) {
      this.tenantService.deleteTenant(id).subscribe(() => {
        this.loadData();
      });
    }
  }

  openModal(tenant?: Tenant): void {
    if (tenant) {
      this.selectedTenant = tenant;
    } else {
      this.selectedTenant = null;

      this.newTenant = {
        name: '',
        email: '',
        phone: '',
        unitNumber: '',
        monthlyRent: 0,
        status: 'active',
      };
    }

    this.showAddModal = true;
  }

  closeModal(): void {
    this.showAddModal = false;
    this.selectedTenant = null;
  }
}
