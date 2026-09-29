import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TenantDataService } from '../../../services/tenant-data.service';

@Component({
  selector: 'app-maintenance',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './maintenance.component.html',
  styleUrls: ['./maintenance.component.css'],
})
export class MaintenanceComponent implements OnInit {
  // List of requests
  requests: any[] = [];
  isLoading = true;
  errorMessage = '';

  // New request form
  showForm = false;
  newRequest = {
    title: '',
    description: '',
    priority: 'normal', // low, normal, high, urgent
    images: [] as string[], // in real app, handle file upload
  };
  isSubmitting = false;
  submitSuccess = false;
  submitError = '';

  constructor(private tenantDataService: TenantDataService) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.isLoading = true;
    this.errorMessage = '';

    // In real app: this.tenantDataService.getMyMaintenanceRequests().subscribe(...)
    try {
      // Mock data
      this.requests = [
        {
          id: 1,
          title: 'Leaking faucet in kitchen',
          description: 'Water dripping from kitchen sink faucet. Needs replacement.',
          priority: 'high',
          status: 'in-progress',
          dateSubmitted: '2025-04-15T10:30:00',
          estimatedCompletion: '2025-04-20',
          assignedTo: 'Maintenance Team A',
        },
        {
          id: 2,
          title: 'AC not cooling',
          description: 'Air conditioner runs but blows warm air. Filter changed recently.',
          priority: 'urgent',
          status: 'pending',
          dateSubmitted: '2025-05-01T09:15:00',
          estimatedCompletion: null,
        },
        {
          id: 3,
          title: 'Broken window handle',
          description: 'Window in bedroom cannot be closed properly.',
          priority: 'low',
          status: 'completed',
          dateSubmitted: '2025-04-01T14:20:00',
          estimatedCompletion: '2025-04-05',
          completedDate: '2025-04-05',
        },
      ];
    } catch (err) {
      this.errorMessage = 'Failed to load maintenance requests.';
    } finally {
      this.isLoading = false;
    }
  }

  getPriorityClass(priority: string): string {
    switch (priority) {
      case 'urgent':
        return 'priority-urgent';
      case 'high':
        return 'priority-high';
      case 'normal':
        return 'priority-normal';
      case 'low':
        return 'priority-low';
      default:
        return '';
    }
  }

  getPriorityIcon(priority: string): string {
    switch (priority) {
      case 'urgent':
        return 'bi-exclamation-triangle-fill';
      case 'high':
        return 'bi-arrow-up-circle-fill';
      case 'normal':
        return 'bi-dash-circle-fill';
      case 'low':
        return 'bi-arrow-down-circle-fill';
      default:
        return '';
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'in-progress':
        return 'status-progress';
      case 'completed':
        return 'status-completed';
      default:
        return '';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'in-progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      default:
        return status;
    }
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.newRequest = { title: '', description: '', priority: 'normal', images: [] };
    this.submitError = '';
    this.submitSuccess = false;
  }

  submitRequest(): void {
    if (!this.newRequest.title.trim() || !this.newRequest.description.trim()) {
      this.submitError = 'Please fill in both title and description.';
      return;
    }

    this.isSubmitting = true;
    this.submitError = '';
    this.submitSuccess = false;

    // In real app: call tenantDataService.submitMaintenanceRequest(...)
    setTimeout(() => {
      try {
        // Mock successful submission
        const newId = this.requests.length + 1;
        const newRequestObj = {
          id: newId,
          title: this.newRequest.title,
          description: this.newRequest.description,
          priority: this.newRequest.priority,
          status: 'pending',
          dateSubmitted: new Date().toISOString(),
          estimatedCompletion: null,
        };
        this.requests.unshift(newRequestObj); // add to top of list
        this.submitSuccess = true;
        this.resetForm();
        this.showForm = false;
      } catch (err) {
        this.submitError = 'Failed to submit request. Please try again.';
      } finally {
        this.isSubmitting = false;
      }
    }, 1000);
  }
}
