import { ComponentType } from '@angular/cdk/portal';
import { inject, Injectable } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DialogSize } from '../../shared/enums/dialog-size.enum';
@Injectable({
  providedIn: 'root',
})
export class DialogService {
  private readonly dialog = inject(MatDialog);

  openAddEditDialog<T>(
    component: ComponentType<T>,
    config?: MatDialogConfig,
    size: DialogSize = DialogSize.medium,
  ) {
    return this.open(component, {
      ...config,
      panelClass: `panel-class-${size}`,
    });
  }

  private open<T>(component: ComponentType<T>, config?: MatDialogConfig) {
    return this.dialog.open(component, config);
  }
}
