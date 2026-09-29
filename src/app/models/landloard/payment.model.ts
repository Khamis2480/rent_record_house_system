export interface Payment {
  id: number;
  tenantId: number;
  tenantName: string;
  unitNumber: string;
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'paid' | 'pending' | 'overdue';
  lateFee?: number;
  paymentMethod?: 'cash' | 'bank_transfer' | 'credit_card' | 'check';
  notes?: string;
  createdAt: Date;
}