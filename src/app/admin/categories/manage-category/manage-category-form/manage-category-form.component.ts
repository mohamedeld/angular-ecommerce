import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Component, inject } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-manage-category-form',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  templateUrl: './manage-category-form.component.html',
  styleUrl: './manage-category-form.component.scss',
})
export class ManageCategoryFormComponent {
  private readonly formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({
    name: this.formBuilder.group({
      ar: ['', Validators.required],
      en: ['', Validators.required],
    }),
    description: this.formBuilder.group({
      ar: [''],
      en: [''],
    }),
    imageUrl: [null],
    slug: [null],
    createdAt: [new Date()],
    updatedAt: [null],
    isActive: [true],
    parentId: [null],
    productsCount: [0, Validators.min(0)],
  });
}
