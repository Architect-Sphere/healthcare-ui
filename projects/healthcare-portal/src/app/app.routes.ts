import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./features/auth/login').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/auth/register').then(m => m.RegisterComponent) },
  { path: 'mfa-setup', loadComponent: () => import('./features/mfa/mfa-setup').then(m => m.MfaSetupComponent), canActivate: [authGuard] },
  { 
    path: 'admin', 
    loadComponent: () => import('./features/admin/admin-dashboard').then(m => m.AdminDashboardComponent),
    canActivate: [authGuard], 
    data: { roles: ['Admin'] } 
  },
  { 
    path: 'doctor', 
    loadComponent: () => import('./features/doctor/doctor-dashboard').then(m => m.DoctorDashboardComponent),
    canActivate: [authGuard], 
    data: { roles: ['Doctor'] } 
  },
  { 
    path: 'patient', 
    loadComponent: () => import('./features/patient/patient-dashboard').then(m => m.PatientDashboardComponent),
    canActivate: [authGuard], 
    data: { roles: ['Patient'] } 
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
