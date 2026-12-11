import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ManageCategoryFormComponent } from './manage-category-form/manage-category-form.component';

@Component({
  selector: 'app-manage-category',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    ManageCategoryFormComponent,
  ],
  templateUrl: './manage-category.component.html',
  styleUrl: './manage-category.component.scss',
})
export class ManageCategoryComponent {}
