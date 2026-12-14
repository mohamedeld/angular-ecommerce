import { Component, inject, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { DialogService } from '../../core/services/dialog.service';
import { ManageCategoryComponent } from './manage-category/manage-category.component';
import { CategoriesService } from './categories.service';
import { Category } from './categories.model';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
@Component({
  selector: 'app-categories',
  imports: [MatTableModule, MatButtonModule, MatMenuModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
})
export class CategoriesComponent implements OnInit {
  private readonly dialogService = inject(DialogService);
  displayedColumns = signal<string[]>(['name', 'actions']).asReadonly();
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
  addCategory(category?: Category) {
    this.dialogService
      .openAddEditDialog(ManageCategoryComponent, { data: category })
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
