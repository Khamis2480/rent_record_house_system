import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  LucideAngularModule,
  Building2,
  Home,
  Building,
  Store,
  CheckCircle,
  Wrench,
  XCircle,
  Droplet,
  Dumbbell,
  SquareParking,
  Flower2,
  Users,
  ArrowUpDown,
  Sun,
  Car,
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-angular';

import { PropertyService } from '../../../services/landloard/property.service';
import { Property } from '../../../models/landloard/property.model';

@Component({
  selector: 'app-properties',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule],
  templateUrl: './properties.component.html',
  styleUrls: ['./properties.component.css'],
})
export class PropertiesComponent implements OnInit {
  // Lucide icons
  readonly Building2Icon = Building2;
  readonly HomeIcon = Home;
  readonly BuildingIcon = Building;
  readonly StoreIcon = Store;
  readonly CheckCircleIcon = CheckCircle;
  readonly WrenchIcon = Wrench;
  readonly XCircleIcon = XCircle;
  readonly DropletIcon = Droplet;
  readonly DumbbellIcon = Dumbbell;
  readonly ParkingIcon = SquareParking;
  readonly Flower2Icon = Flower2;
  readonly UsersIcon = Users;
  readonly ArrowUpDownIcon = ArrowUpDown;
  readonly SunIcon = Sun;
  readonly CarIcon = Car;
  readonly SearchIcon = Search;
  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly Trash2Icon = Trash2;
  readonly EyeIcon = Eye;
  readonly ChevronLeftIcon = ChevronLeft;
  readonly ChevronRightIcon = ChevronRight;
  readonly ChevronsLeftIcon = ChevronsLeft;
  readonly ChevronsRightIcon = ChevronsRight;

  // Data
  properties: Property[] = [];
  filteredProperties: Property[] = [];
  paginatedProperties: Property[] = [];
  stats: any = {};

  // UI state
  isLoading = true;
  searchTerm = '';
  selectedType: string = 'all';
  selectedStatus: string = 'all';
  showAddModal = false;
  selectedProperty: Property | null = null;

  // Pagination
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 1;
  pageSizeOptions = [5, 10, 15, 20, 50];

  // Form model
  newProperty: Partial<Property> = {
    name: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    type: 'apartment',
    units: 0,
    occupiedUnits: 0,
    monthlyRent: 0,
    status: 'active',
    amenities: [],
  };

  amenitiesList = [
    'Pool',
    'Gym',
    'Parking',
    'Garden',
    'Clubhouse',
    'Elevator',
    'Rooftop',
    'Garage',
  ];

  constructor(private propertyService: PropertyService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.propertyService.getProperties().subscribe((properties: Property[]) => {
      this.properties = properties;
      this.filterProperties();
      this.isLoading = false;
    });
    this.propertyService.getPropertyStats().subscribe((stats: any) => {
      this.stats = stats;
    });
  }

  filterProperties(): void {
    this.filteredProperties = this.properties.filter((property) => {
      const matchesSearch =
        property.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        property.address.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        property.city.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesType = this.selectedType === 'all' || property.type === this.selectedType;
      const matchesStatus =
        this.selectedStatus === 'all' || property.status === this.selectedStatus;
      return matchesSearch && matchesType && matchesStatus;
    });
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredProperties.length / this.itemsPerPage);
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedProperties = this.filteredProperties.slice(start, end);
  }

  onSearchChange(): void {
    this.filterProperties();
  }
  onTypeFilterChange(): void {
    this.filterProperties();
  }
  onStatusFilterChange(): void {
    this.filterProperties();
  }

  // Pagination methods
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }
  previousPage(): void {
    this.goToPage(this.currentPage - 1);
  }
  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }
  firstPage(): void {
    this.goToPage(1);
  }
  lastPage(): void {
    this.goToPage(this.totalPages);
  }
  onItemsPerPageChange(): void {
    this.currentPage = 1;
    this.updatePagination();
  }

  getPageNumbers(): number[] {
    const maxVisible = 5;
    let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(this.totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1);
    const pages = [];
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }

  // Helper methods
  getTypeIcon(type: string): any {
    switch (type) {
      case 'apartment':
        return this.Building2Icon;
      case 'house':
        return this.HomeIcon;
      case 'condo':
        return this.BuildingIcon;
      case 'commercial':
        return this.StoreIcon;
      default:
        return this.Building2Icon;
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'active':
        return 'status-active';
      case 'maintenance':
        return 'status-maintenance';
      case 'inactive':
        return 'status-inactive';
      default:
        return '';
    }
  }

  getAmenityIcon(amenity: string): any {
    const map: { [key: string]: any } = {
      Pool: this.DropletIcon,
      Gym: this.DumbbellIcon,
      Parking: this.ParkingIcon,
      Garden: this.Flower2Icon,
      Clubhouse: this.UsersIcon,
      Elevator: this.ArrowUpDownIcon,
      Rooftop: this.SunIcon,
      Garage: this.CarIcon,
    };
    return map[amenity] || this.Building2Icon;
  }
  getOccupancyPercentage(property: Property): number {
    if (property.units === 0) return 0;
    const percentage = (property.occupiedUnits / property.units) * 100;
    return parseFloat(percentage.toFixed(2));
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  }

  // CRUD operations (unchanged)
  addProperty(): void {
    if (this.newProperty.name && this.newProperty.address) {
      const property: Property = {
        id: 0,
        name: this.newProperty.name!,
        address: this.newProperty.address!,
        city: this.newProperty.city!,
        state: this.newProperty.state!,
        zipCode: this.newProperty.zipCode!,
        type: this.newProperty.type as any,
        units: this.newProperty.units || 0,
        occupiedUnits: this.newProperty.occupiedUnits || 0,
        monthlyRent: this.newProperty.monthlyRent || 0,
        status: this.newProperty.status as any,
        amenities: this.newProperty.amenities || [],
        image: `https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop`,
      };
      this.propertyService.addProperty(property).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  editProperty(property: Property): void {
    this.selectedProperty = { ...property };
    this.showAddModal = true;
  }

  updateProperty(): void {
    if (this.selectedProperty) {
      this.propertyService.updateProperty(this.selectedProperty).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  deleteProperty(id: number): void {
    if (
      confirm(
        'Are you sure you want to delete this property? This will also remove all associated tenants.',
      )
    ) {
      this.propertyService.deleteProperty(id).subscribe(() => this.loadData());
    }
  }

  openModal(property?: Property): void {
    if (property) {
      this.selectedProperty = property;
    } else {
      this.selectedProperty = null;
      this.newProperty = {
        name: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        type: 'apartment',
        units: 0,
        occupiedUnits: 0,
        monthlyRent: 0,
        status: 'active',
        amenities: [],
      };
    }
    this.showAddModal = true;
  }

  closeModal(): void {
    this.showAddModal = false;
    this.selectedProperty = null;
  }

  toggleAmenity(amenity: string): void {
    const current = this.selectedProperty
      ? this.selectedProperty.amenities || []
      : this.newProperty.amenities || [];
    const idx = current.indexOf(amenity);
    if (idx !== -1) current.splice(idx, 1);
    else current.push(amenity);
    if (this.selectedProperty) this.selectedProperty.amenities = [...current];
    else this.newProperty.amenities = [...current];
  }

  isAmenitySelected(amenity: string): boolean {
    const current = this.selectedProperty
      ? this.selectedProperty.amenities || []
      : this.newProperty.amenities || [];
    return current.includes(amenity);
  }
}
