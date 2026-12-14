import { Component, inject, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ManageCategoryFormComponent } from './manage-category-form/manage-category-form.component';
import { TranslatePipe } from '@ngx-translate/core';
import { Category } from '../categories.model';

@Component({
  selector: 'app-manage-category',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    ManageCategoryFormComponent,
    TranslatePipe,
  ],
  templateUrl: './manage-category.component.html',
  styleUrl: './manage-category.component.scss',
})
export class ManageCategoryComponent {
  readonly manageForm = viewChild.required(ManageCategoryFormComponent);
  readonly data = inject<Category>(MAT_DIALOG_DATA);

  save(event: Event) {
    this.manageForm().save(event);
  }
}
