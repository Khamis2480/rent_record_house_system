export interface Property {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  type: 'apartment' | 'house' | 'condo' | 'commercial';
  units: number;
  occupiedUnits: number;
  monthlyRent: number;
  status: 'active' | 'maintenance' | 'inactive';
  image?: string;
  yearBuilt?: number;
  amenities?: string[];
}