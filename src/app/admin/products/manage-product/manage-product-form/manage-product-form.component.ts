import {
  Component,
  inject,
  input,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';

import {
  FormBuilder,
  FormControl,
  FormGroupDirective,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';

import {
  Product,
  CreateProduct,
} from '../../../../shared/models/product.model';
import { Category } from '../../../categories/categories.model';

import { ImageUploadService } from '../../../../shared/services/image-upload.service';
import { CategoriesService } from '../../../categories/categories.service';
import { ProductService } from '../../product.service';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSelectModule } from '@angular/material/select';

import { TranslatePipe } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { MatDialogRef } from '@angular/material/dialog';
import { ManageProductComponent } from '../manage-product.component';

@Component({
  selector: 'app-manage-product-form',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    FormsModule,
    MatSlideToggleModule,
    MatSelectModule,
    TranslatePipe,
  ],
  templateUrl: './manage-product-form.component.html',
  styleUrl: './manage-product-form.component.scss',
})
export class ManageProductFormComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly imageUploadService = inject(ImageUploadService);
  private readonly productsService = inject(ProductService);
  private readonly categoriesService = inject(CategoriesService);
  private readonly toastr = inject(ToastrService);

  private readonly dialogRef = inject(MatDialogRef<ManageProductComponent>);

  product = input<Product>();

  readonly formDirective =
    viewChild.required<FormGroupDirective>('formDirective');

  imagePreview = signal<string | null>(null);
  isUploading = signal(false);
  categories = signal<Category[]>([]);

  availableTags = [
    'Featured',
    'New Arrival',
    'Best Seller',
    'Limited Edition',
    'Popular',
  ];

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

    tags: new FormControl<string[]>([]),

    price: [0, [Validators.required, Validators.min(0.01)]],

    isSale: [false],

    salePrice: [0],

    isActive: [true],

    categoryId: new FormControl<string | null>(null, Validators.required),
  });

  ngOnInit(): void {
    this.getCategories();

    this.form.controls.isSale.valueChanges.subscribe((isSale) => {
      const salePriceControl = this.form.controls.salePrice;

      if (isSale) {
        salePriceControl.setValidators([
          Validators.required,
          Validators.min(0.01),
          this.salePriceValidator(),
        ]);
      } else {
        salePriceControl.clearValidators();
        salePriceControl.setValue(0);
      }

      salePriceControl.updateValueAndValidity();
    });

    if (this.product()) {
      this.patchForm();
    }
  }

  // Load categories
  getCategories(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (categories) => {
        this.categories.set(categories);
      },
      error: () => {
        this.toastr.error('Failed to load categories', 'Error');
      },
    });
  }

  // Patch existing product
  patchForm(): void {
    const product = this.product();

    if (!product) return;

    const {
      name,
      description,
      imageUrl,
      tags,
      price,
      isSale,
      salePrice,
      isActive,
      categoryId,
    } = product;

    this.form.patchValue({
      name,
      description,
      imageUrl,
      tags,
      price,
      isSale,
      salePrice,
      isActive,
      categoryId,
    });

    this.imagePreview.set(imageUrl);
  }

  // Upload image
  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
      this.toastr.error('Please select a valid image', 'Invalid file');
      input.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      this.toastr.error('Image size must be less than 2MB', 'Invalid file');
      input.value = '';
      return;
    }

    this.isUploading.set(true);

    this.imageUploadService.uploadImage(file).subscribe({
      next: (response) => {
        this.form.patchValue({
          imageUrl: response.secure_url,
        });

        this.imagePreview.set(response.secure_url);
        this.isUploading.set(false);
        input.value = '';
      },
      error: () => {
        this.isUploading.set(false);
        input.value = '';

        this.toastr.error('Image upload failed', 'Error');
      },
    });
  }

  // Remove image
  removeImage(): void {
    this.form.patchValue({
      imageUrl: null,
    });

    this.imagePreview.set(null);
  }

  // Validate sale price
  private salePriceValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const salePrice = Number(control.value);
      const price = Number(this.form.controls.price.value);

      if (!salePrice || !price || salePrice >= price) {
        return { invalidSalePrice: true };
      }

      return null;
    };
  }

  // Save product
  save(event: Event): void {
    this.formDirective().onSubmit(event);

    if (this.isUploading() || this.form.invalid) {
      return;
    }

    const product = this.form.getRawValue() as CreateProduct;

    if (this.product()) {
      this.productsService
        .updateProduct({
          ...product,
          id: this.product()!.id,
        })
        .subscribe({
          next: () => {
            this.toastr.success('Product updated successfully', 'Success');

            this.formDirective().resetForm();
            this.dialogRef.close(true);
          },
          error: () => {
            this.toastr.error(
              'Something went wrong while updating the product',
              'Error',
            );
          },
        });
    } else {
      this.productsService.addProduct(product).subscribe({
        next: () => {
          this.toastr.success('Product added successfully', 'Success');

          this.formDirective().resetForm();
          this.dialogRef.close(true);
        },
        error: () => {
          this.toastr.error(
            'Something went wrong while adding the product',
            'Error',
          );
        },
      });
    }
  }
}
