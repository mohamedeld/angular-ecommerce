import { FormControl, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const passwordMatchValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (!password || !confirmPassword) return null;

  // Clear previous mismatch error so it can be re-evaluated
  if (confirmPassword.hasError('passwordMismatch')) {
    const errors = { ...confirmPassword.errors };
    delete errors['passwordMismatch'];
    confirmPassword.setErrors(Object.keys(errors).length ? errors : null);
  }

  if (password.value !== confirmPassword.value) {
    // Set error on both the group and the confirmPassword control
    confirmPassword.setErrors({
      ...confirmPassword.errors,
      passwordMismatch: true,
    });
    return { passwordMismatch: true };
  }

  return null;
};

export class PasswordErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(
    control: FormControl | null,
    form: FormGroupDirective | NgForm | null,
  ): boolean {
    const isSubmitted = form && form.submitted;
    return !!(
      control &&
      control.invalid &&
      (control.touched || isSubmitted) &&
      (control.hasError('passwordMismatch') ||
        control.parent?.hasError('passwordMismatch'))
    );
  }
}
