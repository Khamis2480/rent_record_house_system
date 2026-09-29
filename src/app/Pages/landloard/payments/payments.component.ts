import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, DollarSign, Clock, TriangleAlert, TrendingUp } from 'lucide-angular';
import { PaymentService } from '../../../services/landloard/payment.service';
import { Payment } from '../../../models/landloard/payment.model';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule],
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.css'],
})
export class PaymentsComponent implements OnInit {
  // Lucide icons for stats section
  readonly DollarSign = DollarSign;
  readonly Clock = Clock;
  readonly TriangleAlert = TriangleAlert;
  readonly TrendingUp = TrendingUp;

  payments: Payment[] = [];
  filteredPayments: Payment[] = [];
  paginatedPayments: Payment[] = [];
  stats: any = {};

  isLoading = true;
  searchTerm = '';
  selectedStatus: string = 'all';
  viewMode: 'grid' | 'list' = 'grid';
  showAddModal = false;
  selectedPayment: Payment | null = null;

  currentPage = 1;
  itemsPerPage = 6;
  totalPages = 1;
  pageSizeOptions = [6, 12, 24, 48];

  statuses = ['paid', 'pending', 'overdue'];
  paymentMethods = ['cash', 'bank_transfer', 'credit_card', 'check'];

  newPayment: Partial<Payment> = {
    tenantName: '',
    unitNumber: '',
    amount: 0,
    dueDate: new Date(),
    status: 'pending',
    paymentMethod: 'bank_transfer',
    notes: '',
  };

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.paymentService.getPayments().subscribe((payments) => {
      this.payments = payments;
      this.filterPayments();
      this.isLoading = false;
    });
    this.paymentService.getStats().subscribe((stats) => (this.stats = stats));
  }

  filterPayments(): void {
    this.filteredPayments = this.payments.filter((payment) => {
      const matchesSearch =
        payment.tenantName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        payment.unitNumber.includes(this.searchTerm);
      const matchesStatus = this.selectedStatus === 'all' || payment.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredPayments.length / this.itemsPerPage);
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedPayments = this.filteredPayments.slice(start, end);
  }

  onSearchChange(): void {
    this.filterPayments();
  }
  onStatusFilterChange(): void {
    this.filterPayments();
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
      case 'paid':
        return 'status-paid';
      case 'pending':
        return 'status-pending';
      case 'overdue':
        return 'status-overdue';
      default:
        return '';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'paid':
        return 'bi bi-check-circle-fill';
      case 'pending':
        return 'bi bi-clock-fill';
      case 'overdue':
        return 'bi bi-exclamation-triangle-fill';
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

  addPayment(): void {
    if (this.newPayment.tenantName && this.newPayment.amount && this.newPayment.amount > 0) {
      const payment: Payment = {
        id: 0,
        tenantId: 0,
        tenantName: this.newPayment.tenantName!,
        unitNumber: this.newPayment.unitNumber!,
        amount: this.newPayment.amount!,
        dueDate: this.newPayment.dueDate!,
        status: this.newPayment.status as any,
        paymentMethod: this.newPayment.paymentMethod as any,
        notes: this.newPayment.notes,
        createdAt: new Date(),
      };
      this.paymentService.addPayment(payment).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  editPayment(payment: Payment): void {
    this.selectedPayment = { ...payment };
    this.showAddModal = true;
  }

  updatePayment(): void {
    if (this.selectedPayment) {
      this.paymentService.updatePayment(this.selectedPayment).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  deletePayment(id: number): void {
    if (confirm('Delete this payment record?')) {
      this.paymentService.deletePayment(id).subscribe(() => this.loadData());
    }
  }

  openModal(payment?: Payment): void {
    if (payment) {
      this.selectedPayment = payment;
    } else {
      this.selectedPayment = null;
      this.newPayment = {
        tenantName: '',
        unitNumber: '',
        amount: 0,
        dueDate: new Date(),
        status: 'pending',
        paymentMethod: 'bank_transfer',
        notes: '',
      };
    }
    this.showAddModal = true;
  }

  closeModal(): void {
    this.showAddModal = false;
    this.selectedPayment = null;
  }
}
