import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

import {
  LucideAngularModule,
  LayoutDashboard,
  Users,
  Building2,
  CreditCard,
  Wrench,
  FileText,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  LogOut,
  ChevronLeft,
  ChevronRight,
  User
} from 'lucide-angular';

interface NavItem {
  path: string;
  icon: any;
  label: string;
  badge?: number;
}

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent implements OnInit {

  // Sidebar State
  isSidebarCollapsed = false;
  isMobileMenuOpen = false;   // ✅ initialised to false (no overlay)

  // Current Page
  currentRoute = 'Dashboard';

  // Dropdowns
  showNotifications = false;
  showUserMenu = false;

  // Current User
  currentUser = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: ''
  };

  // Notifications
  notifications = [
    {
      id: 1,
      message: 'New payment received from John Doe',
      time: '5 min ago',
      read: false
    },
    {
      id: 2,
      message: 'Maintenance request for Unit 101',
      time: '1 hour ago',
      read: false
    },
    {
      id: 3,
      message: 'Lease renewal for Sarah Williams',
      time: '2 hours ago',
      read: true
    }
  ];

  // Lucide Icons
  readonly icons = {
    dashboard: LayoutDashboard,
    users: Users,
    building: Building2,
    payments: CreditCard,
    maintenance: Wrench,
    leases: FileText,
    reports: BarChart3,
    settings: Settings,
    bell: Bell,
    search: Search,
    menu: Menu,
    logout: LogOut,
    chevronLeft: ChevronLeft,
    chevronRight: ChevronRight,
    user: User
  };

  // Navigation Items
  navItems: NavItem[] = [
    { path: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/app/tenants', icon: Users, label: 'Tenants' },
    { path: '/app/properties', icon: Building2, label: 'Properties' },
    { path: '/app/payments', icon: CreditCard, label: 'Payments', badge: 3 },
    { path: '/app/maintenance', icon: Wrench, label: 'Maintenance' },
    { path: '/app/leases', icon: FileText, label: 'Leases' },
    { path: '/app/reports', icon: BarChart3, label: 'Reports' },
    { path: '/app/settings', icon: Settings, label: 'Settings' }
  ];

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateCurrentRoute();
      });
  }

  ngOnInit(): void {
    this.checkMobile();        // safe – it will not open the overlay
    this.updateCurrentRoute();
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
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    this.router.navigate(['/login']);
  }

  // Mark notifications as read
  markAllAsRead(): void {
    this.notifications.forEach(notification => notification.read = true);
  }

  // Get unread notifications
  getUnreadCount(): number {
    return this.notifications.filter(notification => !notification.read).length;
  }

  // ✅ FIXED: Only close the menu when resizing to desktop; never open it automatically
  @HostListener('window:resize')
  checkMobile(): void {
    // If resizing from mobile to desktop while the mobile menu was open, close it.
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