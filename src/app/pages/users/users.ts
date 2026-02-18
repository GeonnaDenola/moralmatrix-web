import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

type UserRow = { id: number; name: string; email: string; role: string; created_at: string };
type RolesRes = { roles: string[] };
type UsersRes = { data: UserRow[] };

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class UsersPageComponent implements OnInit {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  loading = true;
  saving = false;
  error = '';
  success = '';

  roles: string[] = [];
  users: UserRow[] = [];

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(190)]],
    role: ['admin', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    password_confirmation: ['', [Validators.required]],
  });

  ngOnInit(): void {
    this.loadRolesAndUsers();
  }

  loadRolesAndUsers(): void {
    this.loading = true;
    this.error = '';
    this.success = '';

    this.http.get<RolesRes>('/api/admin/roles').subscribe({
      next: (r) => {
        this.roles = r.roles ?? [];
        if (this.roles.length && !this.roles.includes(this.form.controls.role.value)) {
          this.form.controls.role.setValue(this.roles[0]);
        }
        this.loadUsers();
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message ?? 'Failed to load roles (check auth/permission).';
      },
    });
  }

  loadUsers(): void {
    this.http.get<UsersRes>('/api/admin/users').subscribe({
      next: (r) => {
        this.users = r.data ?? [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message ?? 'Failed to load users.';
      },
    });
  }

  generatePassword(): void {
    const p = this.randomPassword(12);
    this.form.patchValue({ password: p, password_confirmation: p });
  }

  private randomPassword(len: number): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%';
    let out = '';
    for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  submit(): void {
    this.error = '';
    this.success = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();

    this.saving = true;
    this.http.post('/api/admin/users', payload).subscribe({
      next: () => {
        this.saving = false;
        this.success = 'User created successfully.';

        const defaultRole = this.roles[0] ?? 'admin';
        this.form.reset({
          name: '',
          email: '',
          role: defaultRole,
          password: '',
          password_confirmation: '',
        });

        this.loadUsers();
      },
      error: (err) => {
        this.saving = false;

        const v = err?.error?.errors;
        if (v) this.error = Object.values(v).flat().join(' ');
        else this.error = err?.error?.message ?? 'Failed to create user.';
      },
    });
  }
}
