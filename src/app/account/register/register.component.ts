import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import {
  PasswordErrorStateMatcher,
  passwordMatchValidator,
} from '../../shared/validators/confirm-password.validator';

@Component({
  selector: 'app-register',
  imports: [
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    FormsModule,
    MatCheckboxModule,
    MatIconModule,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  private readonly formBuilder = inject(FormBuilder);
  isPasswordVisible = signal(false);
  isConfirmPasswordVisible = signal(false);
  readonly form = this.formBuilder.group(
    {
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]],
      acceptTerms: [false, Validators.requiredTrue],
    },
    { validators: passwordMatchValidator },
  );
  togglePasswordVisibility() {
    this.isPasswordVisible.update((prev) => !prev);
  }
  toggleConfirmPasswordVisibility() {
    this.isConfirmPasswordVisible.update((prev) => !prev);
  }
  readonly passwordMatcher = new PasswordErrorStateMatcher();
  signUp() {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }
}
