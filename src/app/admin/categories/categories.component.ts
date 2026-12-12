import { Component, inject, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { DialogService } from '../../core/services/dialog.service';
import { ManageCategoryComponent } from './manage-category/manage-category.component';
import { CategoriesService } from './categories.service';
import { Category } from './categories.model';
@Component({
  selector: 'app-categories',
  imports: [MatTableModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
})
export class CategoriesComponent implements OnInit {
  private readonly dialogService = inject(DialogService);
  displayedColumns = signal<string[]>(['name']).asReadonly();
  private readonly categoriesService = inject(CategoriesService);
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
  addCategory() {
    this.dialogService
      .openAddEditDialog(ManageCategoryComponent)
      .afterClosed()
      .subscribe({
        next: (value) => {
          if (value) {
            this.getCategories();
          }
        },
      });
  }
}
