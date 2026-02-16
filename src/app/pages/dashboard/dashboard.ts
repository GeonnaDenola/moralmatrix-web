import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  standalone: true,
})
export class DashboardComponent implements OnInit {
  me: any;
  loading = true;
  error: string | null = null;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.http.get('/api/me').subscribe({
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
    });
  }
}