import {
  FormBuilder,
  FormControl,
  FormGroupDirective,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Component, inject, input, OnInit, viewChild } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { TranslatePipe } from '@ngx-translate/core';
import { CategoriesService } from '../../categories.service';
import { Category, CreateCategory } from '../../categories.model';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { MatDialogRef } from '@angular/material/dialog';
import { ManageCategoryComponent } from '../manage-category.component';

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
export class ManageCategoryFormComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly categoriesService = inject(CategoriesService);
  private readonly toastr = inject(ToastrService);
  private readonly dialogRef = inject(MatDialogRef<ManageCategoryComponent>);
  readonly category = input<Category>();
  readonly formDirective =
    viewChild.required<FormGroupDirective>('formDirective');

  ngOnInit(): void {
    if (this.category()) {
      this.patchForm();
    }
  }

  form = this.formBuilder.group({
    name: this.formBuilder.group({
      ar: ['', Validators.required],
      en: ['', Validators.required],
    }),
    description: this.formBuilder.group({
      ar: [''],
      en: [''],
    }),
    imageUrl: new FormControl<string | null>(null),
    slug: new FormControl<string | null>(null),
    createdAt: [new Date()],
    updatedAt: new FormControl<Date | null>(null),
    isActive: [true],
    parentId: new FormControl<string | null>(null),
    productsCount: [0, Validators.min(0)],
  });
  patchForm() {
    const category = this.category();
    if (category) {
      const {
        name,
        description,
        imageUrl,
        slug,
        parentId,
        isActive,
        productsCount,
      } = category;
      this.form.patchValue({
        name,
        description,
        imageUrl,
        slug,
        parentId,
        isActive,
        productsCount,
      });
    }
  }
  save(event: Event) {
    this.formDirective().onSubmit(event);
    if (this.form.valid) {
      const category = this.form.getRawValue() as CreateCategory;
      if (this.category()) {
        this.categoriesService
          .updateCategory({
            ...category,
            id: this.category()?.id,
          })
          .subscribe({
            next: (value) => {
              this.toastr.success('Category Updated successfully', 'Success');

              this.formDirective().resetForm();
              this.dialogRef.close(true);
            },
            error: (err) => {
              this.toastr.error(
                'Something went wrong while adding the category',
                'Error',
              );
            },
          });
      } else {
        this.categoriesService.addCategory(category).subscribe({
          next: (value) => {
            this.toastr.success('Category added successfully', 'Success');

            this.formDirective().resetForm();
            this.dialogRef.close(true);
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
}
