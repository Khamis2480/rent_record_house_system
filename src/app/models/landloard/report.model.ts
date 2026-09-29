export interface FinancialSummary {
  totalRevenue: number;
  totalExpenses: number;
  netIncome: number;
  pendingPayments: number;
  occupancyRate: number;
}

export interface RentCollectionData {
  month: string;
  collected: number;
  expected: number;
  late: number;
}

export interface PropertyPerformance {
  propertyName: string;
  occupancyRate: number;
  monthlyRevenue: number;
  maintenanceRequests: number;
}
