import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { Header } from './layout/header/header';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'dashboard', component: DashboardComponent },

  //default page
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
