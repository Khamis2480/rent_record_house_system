export interface MaintenanceRequest {
   id: number;
  tenantId: number;        // ← add this
  tenantName: string;
  unitNumber: string;
  issueType: 'plumbing' | 'electrical' | 'hvac' | 'appliance' | 'structural' | 'other';
  description: string;
  priority: 'low' | 'medium' | 'high' | 'emergency';
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  requestedDate: Date;
  scheduledDate?: Date;
  completedDate?: Date;
  assignedTo?: string;
  estimatedCost?: number;
  notes?: string;
  images?: string[];
}