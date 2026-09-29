import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { TenantDataService } from '../../../services/tenant-data.service';

@Component({
  selector: 'app-pay-rent',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './pay-rent.component.html',
  styleUrls: ['./pay-rent.component.css'],
})
export class PayRentComponent implements OnInit {
  // Rent information
  currentRent = {
    amount: 750000,
    dueDate: '2025-05-01',
    status: 'pending',
    lateFee: 0,
    totalAmount: 750000,
  };

  // Payment form
  paymentMethod = 'card';
  cardNumber = '';
  cardHolder = '';
  expiryMonth = '';
  expiryYear = '';
  cvv = '';

  mobileNumber = '';
  mobileProvider = 'vodacom';

  bankAccount = '';
  bankCode = '';

  isLoading = true;
  isProcessing = false;
  paymentSuccess = false;
  errorMessage = '';
  receiptId = '';

  constructor(
    private tenantDataService: TenantDataService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadCurrentRent();
  }

  loadCurrentRent(): void {
    console.log('loadCurrentRent started, isLoading =', this.isLoading);
    this.isLoading = true;
    try {
      // Assign the mock data (no `...` placeholder)
      this.currentRent = {
        amount: 750000,
        dueDate: '2025-05-01',
        status: 'pending',
        lateFee: 0,
        totalAmount: 750000,
      };
      console.log('currentRent assigned');
    } catch (err) {
      console.error('Error loading rent:', err);
      this.errorMessage = 'Failed to load rent details.';
    } finally {
      this.isLoading = false;
      console.log('isLoading set to false');
    }
  }

  getDaysUntilDue(): number {
    const due = new Date(this.currentRent.dueDate);
    const today = new Date();
    const diff = due.getTime() - today.getTime();
    return Math.ceil(diff / (1000 * 3600 * 24));
  }

  getStatusClass(): string {
    const days = this.getDaysUntilDue();
    if (days < 0) return 'overdue';
    if (days <= 3 && this.currentRent.status !== 'paid') return 'pending';
    if (this.currentRent.status === 'paid') return 'paid';
    return 'pending';
  }

  getStatusText(): string {
    const days = this.getDaysUntilDue();
    if (this.currentRent.status === 'paid') return 'Paid';
    if (days < 0) return 'Overdue';
    if (days === 0) return 'Due Today';
    if (days <= 3) return `Due in ${days} days`;
    const dueDate = new Date(this.currentRent.dueDate);
    const formattedDate = dueDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    return `Due on ${formattedDate}`;
  }

  calculateTotal(): number {
    return this.currentRent.amount + (this.currentRent.lateFee || 0);
  }

  submitPayment(): void {
    this.errorMessage = '';

    // Validation
    if (this.paymentMethod === 'card') {
      if (
        !this.cardNumber ||
        !this.cardHolder ||
        !this.expiryMonth ||
        !this.expiryYear ||
        !this.cvv
      ) {
        this.errorMessage = 'Please fill in all card details';
        return;
      }
      const rawNumber = this.cardNumber.replace(/\s/g, '');
      if (rawNumber.length !== 16) {
        this.errorMessage = 'Invalid card number (must be 16 digits)';
        return;
      }
      if (this.cvv.length !== 3) {
        this.errorMessage = 'Invalid CVV (must be 3 digits)';
        return;
      }
    } else if (this.paymentMethod === 'mobile') {
      if (!this.mobileNumber || this.mobileNumber.length < 9) {
        this.errorMessage = 'Please enter a valid mobile number';
        return;
      }
    } else if (this.paymentMethod === 'bank') {
      if (!this.bankAccount || !this.bankCode) {
        this.errorMessage = 'Please enter bank account details';
        return;
      }
    }

    this.isProcessing = true;

    // Simulate payment processing
    setTimeout(() => {
      this.paymentSuccess = true;
      this.receiptId = 'RCPT-' + Math.random().toString(36).substr(2, 8).toUpperCase();
      this.isProcessing = false;
      this.currentRent.status = 'paid';
    }, 2000);
  }

  downloadReceipt(): void {
    this.router.navigate(['/tenant/receipts', this.receiptId]);
  }

  closeSuccess(): void {
    this.paymentSuccess = false;
    this.router.navigate(['/tenant/dashboard']);
  }

  formatCardNumber(event: any): void {
    let value = event.target.value.replace(/\s/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    this.cardNumber = formatted;
  }
}
