import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { LucideAngularModule, Menu, HouseHeart, Bell, LogOut, Home, Building, CreditCard, Clock, Receipt, Wrench, MessageSquare, User, Settings, Search, ChevronLeft, ChevronRight } from 'lucide-angular';
import { AuthService } from '../../services/auth.service';

interface NavItem {
  path: string;
  icon: any;
  label: string;
  badge?: number;
}

@Component({
  selector: 'app-tenant-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './tenant-layout.component.html',
  styleUrls: ['./tenant-layout.component.css'],
})
export class TenantLayoutComponent implements OnInit {

  // Sidebar State
  isSidebarCollapsed = false;
  isMobileMenuOpen = false;

  // Current Page
  currentRoute = 'Dashboard';

  // Dropdowns
  showNotifications = false;
  showUserMenu = false;

  // Current User
  tenantName = '';
  tenantEmail = '';

  // Notifications
  notifications = [
    {
      id: 1,
      message: 'Rent payment due in 5 days',
      time: '5 min ago',
      read: false
    },
    {
      id: 2,
      message: 'Maintenance request updated',
      time: '1 hour ago',
      read: false
    },
    {
      id: 3,
      message: 'Lease renewal reminder',
      time: '2 hours ago',
      read: true
    }
  ];

  // Lucide Icons
  readonly icons = {
    menu: Menu,
    houseHeart: HouseHeart,
    bell: Bell,
    logout: LogOut,
    search: Search,
    chevronLeft: ChevronLeft,
    chevronRight: ChevronRight,
    user: User,
    settings: Settings
  };

  // Navigation Items
  navItems: NavItem[] = [
    { path: '/tenant/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/tenant/my-unit', icon: Building, label: 'My Unit' },
    { path: '/tenant/pay-rent', icon: CreditCard, label: 'Pay Rent' },
    { path: '/tenant/payment-history', icon: Clock, label: 'Payment History' },
    { path: '/tenant/receipts/:id', icon: Receipt, label: 'Receipts' },
    { path: '/tenant/maintenance', icon: Wrench, label: 'Maintenance' },
    { path: '/tenant/messages', icon: MessageSquare, label: 'Messages' },
    { path: '/tenant/my-profile', icon: User, label: 'My Profile' },
    { path: '/tenant/settings', icon: Settings, label: 'Settings' }
  ];

  constructor(
    private auth: AuthService,
    private router: Router
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateCurrentRoute();
      });
  }

  ngOnInit(): void {
    this.checkMobile();
    this.updateCurrentRoute();

    // Load user data
    const user = this.auth.getCurrentUser();
    if (user) {
      this.tenantName = (user as any).fullName || user.name || 'Tenant User';
      this.tenantEmail = user.email || 'tenant@example.com';
    }
  }

  // Update page title
  updateCurrentRoute(): void {
    const currentPath = this.router.url;
    const currentNavItem = this.navItems.find(item =>
      currentPath.includes(item.path)
    );
    this.currentRoute = currentNavItem ? currentNavItem.label : 'Dashboard';
  }

  // Sidebar Toggle
  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  // Notifications Toggle
  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    if (this.showNotifications) this.showUserMenu = false;
  }

  // User Menu Toggle
  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
    if (this.showUserMenu) this.showNotifications = false;
  }

  // Logout
  logout(): void {
    this.auth.logout();
  }

  // Mark notifications as read
  markAllAsRead(): void {
    this.notifications.forEach(notification => notification.read = true);
  }

  // Get unread notifications
  getUnreadCount(): number {
    return this.notifications.filter(notification => !notification.read).length;
  }

  // Close mobile sidebar when resizing to desktop
  @HostListener('window:resize')
  checkMobile(): void {
    if (window.innerWidth > 768 && this.isMobileMenuOpen) {
      this.isMobileMenuOpen = false;
    }
  }

  // Close mobile sidebar when clicking on content (only on mobile)
  closeMobileMenu(): void {
    if (window.innerWidth <= 768) {
      this.isMobileMenuOpen = false;
    }
  }
}