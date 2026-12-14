import { Component, inject, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ManageProductFormComponent } from './manage-product-form/manage-product-form.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-manage-product',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    ManageProductFormComponent,
    TranslatePipe,
  ],
  templateUrl: './manage-product.component.html',
  styleUrl: './manage-product.component.scss',
})
export class ManageProductComponent {
  manageForm = viewChild.required(ManageProductFormComponent);
  data = inject(MAT_DIALOG_DATA);

  save(event: Event) {
    this.manageForm().save(event);
  }
}
