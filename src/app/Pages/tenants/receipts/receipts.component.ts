import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { TenantDataService } from '../../../services/tenant-data.service';

@Component({
  selector: 'app-receipt-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './receipts.component.html',
  styleUrls: ['./receipts.component.css'],
})
export class ReceiptDetailComponent implements OnInit {
  receiptId: string = '';
  isLoading = true;
  errorMessage = '';
  receipt: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tenantDataService: TenantDataService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.receiptId = params['id'];
      this.loadReceipt();
    });
  }

  loadReceipt(): void {
    this.isLoading = true;
    this.errorMessage = '';

    // Mock receipt data (replace with service call)
    try {
      // In real app: this.tenantDataService.getReceipt(this.receiptId).subscribe(...)
      this.receipt = {
        id: this.receiptId,
        receiptNumber: this.receiptId,
        date: '2025-05-01',
        amount: 750000,
        paymentMethod: 'card',
        transactionId: 'TXN' + Math.random().toString(36).substr(2, 8).toUpperCase(),
        status: 'paid',
        description: 'May 2025 Rent Payment',
        tenantName: 'Jane Tenant',
        tenantEmail: 'jane@example.com',
        unitNumber: 'B-204',
        propertyName: 'Mangapwani Heights',
        landlordName: 'John Landlord',
        landlordPhone: '+255 123 456 789',
        dueDate: '2025-05-01',
        paidOn: new Date().toISOString(),
      };
    } catch (err) {
      this.errorMessage = 'Failed to load receipt.';
    } finally {
      this.isLoading = false;
    }
  }

  printReceipt(): void {
    const printContents = document.getElementById('receipt-content')?.innerHTML;
    const originalContents = document.body.innerHTML;
    if (printContents) {
      document.body.innerHTML = printContents;
      window.print();
      document.body.innerHTML = originalContents;
      window.location.reload(); // reload to restore original content
    }
  }

  goBack(): void {
    this.router.navigate(['/tenant/payment-history']);
  }

  downloadPDF(): void {
    // In a real app, you could generate a PDF using a library or call backend API.
    alert('PDF download feature coming soon. You can print to save as PDF.');
    // For now, just call print which can save as PDF.
    this.printReceipt();
  }
}
