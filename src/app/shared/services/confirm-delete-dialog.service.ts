import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { ConfirmDeleteDialogComponent } from '../components/confirm-delete-dialog/confirm-delete-dialog.component';

@Injectable({
  providedIn: 'root',
})
export class ConfirmDeleteDialogService {
  private readonly dialog = inject(MatDialog);
  confirm(title: string, message: string): Promise<boolean> {
    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      disableClose: true,
      width: '400px',
      data: {
        title,
        message,
      },
    });
    return firstValueFrom(dialogRef.afterClosed());
  }
}
