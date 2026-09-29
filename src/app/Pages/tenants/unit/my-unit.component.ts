import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Building, Home, Calculator, CalendarCheck } from 'lucide-angular';
import { TenantDataService } from '../../../services/tenant-data.service';

@Component({
  selector: 'app-my-unit',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './my-unit.component.html',
  styleUrls: ['./my-unit.component.css']
})
export class MyUnitComponent implements OnInit {
  // Lucide icons for summary-grid
  readonly Building = Building;
  readonly Home = Home;
  readonly Calculator = Calculator;
  readonly CalendarCheck = CalendarCheck;

  // Unit details
  unit: any = {
    unitNumber: '',
    propertyName: '',
    address: '',
    propertyType: '',
    floor: '',
    bedrooms: 0,
    bathrooms: 0,
    squareFeet: 0,
    monthlyRent: 0,
    securityDeposit: 0,
    leaseStart: '',
    leaseEnd: '',
    landlordName: '',
    landlordEmail: '',
    landlordPhone: '',
    features: [] as string[],
    images: [] as string[]
  };

  isLoading = false;
  errorMessage = '';

  constructor(private tenantDataService: TenantDataService) {}

  ngOnInit(): void {
    this.loadUnitData();
  }

  loadUnitData(): void {
    this.isLoading = false;
    
    // Try to get from service or local storage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const tenantId = user.id || 102;
    
    // In real app, fetch from API
    // For now, mock data
    setTimeout(() => {
      this.unit = {
        unitNumber: 'B-204',
        propertyName: 'Mangapwani Heights',
        address: 'Mangapwani, Zanzibar Urban, Tanzania',
        propertyType: 'Apartment',
        floor: '2nd Floor',
        bedrooms: 2,
        bathrooms: 2,
        squareFeet: 850,
        monthlyRent: 750000,
        securityDeposit: 750000,
        leaseStart: '2024-06-01',
        leaseEnd: '2025-05-31',
        landlordName: 'John Landlord',
        landlordEmail: 'landlord@example.com',
        landlordPhone: '+255 123 456 789',
        features: [
          'Air Conditioning',
          'Balcony',
          'Furnished',
          'Parking Space',
          'Security System',
          'Water Heater',
          'Kitchen Appliances',
          'High Speed Internet'
        ],
        images: [
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
          'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400',
          'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=400'
        ]
      };
      this.isLoading = false;
    }, 500);
  }

  getLeaseProgress(): number {
    const start = new Date(this.unit.leaseStart);
    const end = new Date(this.unit.leaseEnd);
    const today = new Date();
    const total = end.getTime() - start.getTime();
    const elapsed = today.getTime() - start.getTime();
    let percent = (elapsed / total) * 100;
    percent = Math.min(Math.max(percent, 0), 100);
    return Math.floor(percent);
  }

  contactLandlord(): void {
    if (this.unit.landlordPhone) {
      window.location.href = `tel:${this.unit.landlordPhone}`;
    }
  }

  emailLandlord(): void {
    if (this.unit.landlordEmail) {
      window.location.href = `mailto:${this.unit.landlordEmail}`;
    }
  }
}