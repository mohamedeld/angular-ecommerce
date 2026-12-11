import { Component, inject, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { DialogService } from '../../core/services/dialog.service';
import { ManageCategoryComponent } from './manage-category/manage-category.component';
@Component({
  selector: 'app-categories',
  imports: [MatTableModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
})
export class CategoriesComponent {
  private readonly dialogService = inject(DialogService);

  displayedColumns = signal<string[]>(['name']).asReadonly();

  dataSource = [
    { id: '1', name: 'Cat1' },
    { id: '2', name: 'Cat2' },
  ];
  addCategory() {
    this.dialogService.openAddEditDialog(ManageCategoryComponent);
  }
}
