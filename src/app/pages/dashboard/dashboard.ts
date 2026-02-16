
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  standalone: true,
  template: `<h1>Dashboard</h1><pre>{{ me | json }}</pre>`,
})
export class DashboardComponent implements OnInit {
  me: any;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get('/api/me').subscribe({
      next: (data) => {
        console.log('ME:', data);
        this.me = data;
      },
      error: (err) => console.error('ME error:', err),
    });
  }
}


