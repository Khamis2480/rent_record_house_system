export interface User {
  id: number;
  name: string;
  email: string;
  role: 'landlord' | 'tenant';
  tenantId?: number;
  avatar?: string;
}