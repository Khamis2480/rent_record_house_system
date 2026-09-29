import { Routes } from '@angular/router';
import { RegisterComponent } from './Pages/home/register/register.component';

// Landlord components (unchanged)
import { LoginComponent } from './Pages/home/login/Login.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { DashboardComponent } from './Pages/landloard/dashboard/dashboard.component';
import { TenantsComponent } from './Pages/landloard/tenants/tenants.component';
import { PropertiesComponent } from './Pages/landloard/properties/properties.component';
import { MaintenanceComponent as LandlordMaintenanceComponent } from './Pages/landloard/maintenance/maintenance.component';
import { LeasesComponent } from './Pages/landloard/leases/leases.component';
import { ReportsComponent } from './Pages/landloard/reports/reports.component';
import { PaymentsComponent } from './Pages/landloard/payments/payments.component';
import { SettingsComponent } from './Pages/landloard/settings/settings.component';


// Tenant components
import { TenantLayoutComponent } from './layout/tenant-layout/tenant-layout.component';
import { TenantDashboardComponent } from './Pages/tenants/dashboard/dashboard.component';
import { MyUnitComponent } from './Pages/tenants/unit/my-unit.component';
import { PayRentComponent } from './Pages/tenants/rent/pay-rent.component';
import { PaymentHistoryComponent } from './Pages/tenants/payment/payment-history.component';
import { ReceiptDetailComponent } from './Pages/tenants/receipts/receipts.component';
import { MaintenanceComponent as TenantMaintenanceComponent } from './Pages/tenants/maintanances/maintenance.component';
import { MessagesComponent } from './Pages/tenants/messages/messages.component';
import { MyProfileComponent } from './Pages/tenants/my-profile/my-profile.component';
import { SettingsComponent as TenantSettingsComponent } from './Pages/tenants/settings/settings.component';

// Guards
import { AuthGuard } from './guard/auth.guard';
import { RoleGuard } from './guard/role.guard';

export const routes: Routes = [
  // Public routes
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'register', component: RegisterComponent, title: 'Register - RentRecord' },
  // Landlord protected area
  {
    path: 'app',
    component: MainLayoutComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'landlord' },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent, title: 'Dashboard' },
      { path: 'tenants', component: TenantsComponent, title: 'Tenants' },
      { path: 'properties', component: PropertiesComponent, title: 'Properties' },
      { path: 'maintenance', component: LandlordMaintenanceComponent, title: 'Maintenance' },
      { path: 'leases', component: LeasesComponent, title: 'Leases' },
      { path: 'reports', component: ReportsComponent, title: 'Reports' },
      { path: 'payments', component: PaymentsComponent, title: 'Payments' },
      { path: 'settings', component: SettingsComponent, title: 'Settings' },
    ],
  },

  // Tenant protected area
  {
    path: 'tenant',
    component: TenantLayoutComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'tenant' },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: TenantDashboardComponent, title: 'Tenant Dashboard' },
      { path: 'my-unit', component: MyUnitComponent, title: 'My Unit' },
      { path: 'pay-rent', component: PayRentComponent, title: 'Pay Rent' },
      { path: 'payment-history', component: PaymentHistoryComponent, title: 'Payment History' },
      { path: 'receipts/:id', component: ReceiptDetailComponent, title: 'Receipt Detail' }, // ✅ with parameter
      { path: 'maintenance', component: TenantMaintenanceComponent, title: 'Maintenance Requests' },
      { path: 'messages', component: MessagesComponent, title: 'Messages' },
      { path: 'my-profile', component: MyProfileComponent, title: 'My Profile' },
      { path: 'settings', component: TenantSettingsComponent, title: 'Settings' },
    ],
  },

  // Wildcard – redirect to login
  { path: '**', redirectTo: 'login' },
];
