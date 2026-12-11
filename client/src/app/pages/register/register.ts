import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
})
export class Register {
  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });
  error = signal('');

  submit(): void {
    const { name, email, password } = this.form.getRawValue();
    this.error.set('');
    this.auth.register(name, email, password).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (err: HttpErrorResponse) => this.error.set(err.error?.error?.message ?? 'Registration failed'),
    });
  }
}
