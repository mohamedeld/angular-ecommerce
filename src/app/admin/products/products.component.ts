import { Component, inject, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { ToastrService } from 'ngx-toastr';
import { Product } from '../../shared/models/product.model';
import { DialogService } from '../../core/services/dialog.service';
import { ProductService } from './product.service';
import { ConfirmDeleteDialogService } from '../../shared/services/confirm-delete-dialog.service';
import { ManageProductComponent } from './manage-product/manage-product.component';

@Component({
  selector: 'app-products',
  imports: [MatTableModule, MatButtonModule, MatMenuModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  private readonly dialogService = inject(DialogService);
  private readonly toastr = inject(ToastrService);

  displayedColumns = signal<string[]>([
    'image',
    'name',
    'actions',
  ]).asReadonly();
  private readonly productsService = inject(ProductService);
  private readonly confirmDeleteDialogService = inject(
    ConfirmDeleteDialogService,
  );

  dataSource: Product[] = [];
  ngOnInit(): void {
    this.getProducts();
  }
  getProducts() {
    this.productsService.getAllCategories().subscribe({
      next: (value) => {
        this.dataSource = value;
      },
      error: (err) => {},
    });
  }
  addProduct(product?: Product) {
    this.dialogService
      .openAddEditDialog(ManageProductComponent, {
        data: product,
        disableClose: true,
      })
      .afterClosed()
      .subscribe({
        next: (value) => {
          if (value) {
            this.getProducts();
          }
        },
      });
  }
  remove(product: Product) {
    this.confirmDeleteDialogService
      .confirm('Confirm Delete', 'Are you sure you want to delete this item ?')
      .then((confirmed) => {
        if (confirmed && product) {
          this.productsService.removeProduct(product.id as string).subscribe({
            next: (value) => {
              this.toastr.success('Category Delete successfully', 'Success');
              this.getProducts();
            },
            error: (err) => {
              this.toastr.error(
                'Something went wrong while adding the category',
                'Error',
              );
            },
          });
        }
      });
  }
}
