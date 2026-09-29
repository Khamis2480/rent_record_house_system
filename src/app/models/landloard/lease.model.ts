export interface Lease {
  id: number;
  tenantName: string;
  tenantEmail: string;
  tenantPhone: string;
  propertyName: string;
  unitNumber: string;
  startDate: Date;
  endDate: Date;
  monthlyRent: number;
  securityDeposit: number;
  status: 'active' | 'expiring_soon' | 'expired' | 'terminated';
  documents: string[];
  notes?: string;
  renewalOption: boolean;
  createdAt: Date;
}