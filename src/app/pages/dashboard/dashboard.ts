import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { AuthService } from '../../services/auth';

type MeResponse = {
  id?: number;
  name?: string;
  email?: string;
  role?: string;
};

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  standalone: true,
})
export class DashboardComponent implements OnInit {
  me: any;
  loading = true;
  error: string | null = null;

  stats = {
    totalStudents: 0,
    totalViolationsToday: 0,
    pendingReviews: 0,
    activeUsers: 0,
  };

  recent = [
    { when: new Date(), action: 'System initialized', by: 'Super Admin', tag: 'system' },
    { when: new Date(), action: 'Created user account', by: 'Super Admin', tag: 'users' },
    { when: new Date(), action: 'Reviewed violation report', by: 'Guidance', tag: 'violations' },
  ];

  constructor(
    private http: HttpClient,
    private router: Router,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadMe();

   /* this.http.get('/api/me').subscribe({
      next: (data) => {
        console.log('ME:', data);
        this.me = data;
        this.loading = false;
      },
      error: (err: HttpErrorResponse) => {
        console.error('ME error:', err);
        this.loading = false;
        
        if (err.status === 401) {
          // User is not authenticated, redirect to login
          this.router.navigate(['/login']);
        } else {
          this.error = 'Failed to load user data';
        }
      },
    }); */
  }

  loadMe(): void{
    this.loading = true;
    this.error = '';

    this.http.get<MeResponse>('/api/me').subscribe({
      next: (res) => {
        this.me = res;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message ?? 'Failed to load profile (not authenticated)';
      },
    });
  }

  logout(): void{
    this.auth.logout().subscribe({
      next: () => this.router.navigateByUrl('/login'),
      error: () => {
        localStorage.removeItem('mm_token');
        this.router.navigateByUrl('/login');
      },
    });
  }
}