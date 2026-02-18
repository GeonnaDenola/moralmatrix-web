import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { Header } from './layout/header/header';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.Login) },
  { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent) },

  //default page
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'users', loadComponent: () => import('./pages/users/users').then(m => m.UsersPageComponent) },
];
