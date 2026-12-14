import { Component, inject, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { ToastrService } from 'ngx-toastr';
import { DialogService } from '../../core/services/dialog.service';
import { ManageCategoryComponent } from './manage-category/manage-category.component';
import { CategoriesService } from './categories.service';
import { Category } from './categories.model';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { ConfirmDeleteDialogService } from '../../shared/services/confirm-delete-dialog.service';
@Component({
  selector: 'app-categories',
  imports: [MatTableModule, MatButtonModule, MatMenuModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
})
export class CategoriesComponent implements OnInit {
  private readonly dialogService = inject(DialogService);
  private readonly toastr = inject(ToastrService);

  displayedColumns = signal<string[]>([
    'image',
    'name',
    'actions',
  ]).asReadonly();
  private readonly categoriesService = inject(CategoriesService);
  private readonly confirmDeleteDialogService = inject(
    ConfirmDeleteDialogService,
  );

  dataSource: Category[] = [];
  ngOnInit(): void {
    this.getCategories();
  }
  getCategories() {
    this.categoriesService.getAllCategories().subscribe({
      next: (value) => {
        this.dataSource = value;
      },
      error: (err) => {},
    });
  }
  addCategory(category?: Category) {
    this.dialogService
      .openAddEditDialog(ManageCategoryComponent, {
        data: category,
        disableClose: true,
      })
      .afterClosed()
      .subscribe({
        next: (value) => {
          if (value) {
            this.getCategories();
          }
        },
      });
  }
  remove(category: Category) {
    this.confirmDeleteDialogService
      .confirm('Confirm Delete', 'Are you sure you want to delete this item ?')
      .then((confirmed) => {
        if (confirmed && category) {
          this.categoriesService
            .removeCategory(category.id as string)
            .subscribe({
              next: (value) => {
                this.toastr.success('Category Delete successfully', 'Success');
                this.getCategories();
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
