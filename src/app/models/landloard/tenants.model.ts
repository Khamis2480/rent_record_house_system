export interface Tenant {
  id: number;
  name: string;
  email: string;
  phone: string;
  unitNumber: string;
  monthlyRent: number;
  status: 'active' | 'late' | 'inactive';
  leaseStart: Date;
  leaseEnd: Date;
  avatar?: string;
}
