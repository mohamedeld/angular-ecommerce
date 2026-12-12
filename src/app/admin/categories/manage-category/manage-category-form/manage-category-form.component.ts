import {
  FormBuilder,
  FormGroupDirective,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Component, inject, viewChild } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { TranslatePipe } from '@ngx-translate/core';
import { CategoriesService } from '../../categories.service';
import { Category, CreateCategory } from '../../categories.model';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-manage-category-form',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    FormsModule,
    MatSlideToggle,
    TranslatePipe,
  ],
  templateUrl: './manage-category-form.component.html',
  styleUrl: './manage-category-form.component.scss',
})
export class ManageCategoryFormComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly categoriesService = inject(CategoriesService);
  private readonly toastr = inject(ToastrService);

  readonly formDirective =
    viewChild.required<FormGroupDirective>('formDirective');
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

  save(event: Event) {
    this.formDirective().onSubmit(event);
    if (this.form.valid) {
      const category = this.form.getRawValue() as CreateCategory;

      this.categoriesService.addCategory(category).subscribe({
        next: (value) => {
          this.toastr.success('Category added successfully', 'Success');

          console.log('Category:', value);

          this.formDirective().resetForm();
        },
        error: (err) => {
          this.toastr.error(
            'Something went wrong while adding the category',
            'Error',
          );
        },
      });
    }
  }
}
