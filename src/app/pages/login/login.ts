import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: true,
})
export class Login {
  loading = false;
  error = '';

  form!: FormGroup;

/*  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  }); */

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }


  submit(){
    this.error = '';
    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
  }

  const { email, password } = this.form.value as { email: string; password: string };

  this.loading = true;
  this.auth.login(email, password).subscribe({
    next: () => {
      this.loading = false;
      this.router.navigateByUrl('/dashboard');
    },
    error: (err) => {
      this.loading = false;
      this.error = err?.error?.message ?? 'Login failed';
    }
  });
  }
}
