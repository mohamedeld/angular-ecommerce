import { Component, signal } from '@angular/core';
import {
  ActivatedRoute,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { IMenu } from './admin.model';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
@Component({
  selector: 'app-admin',
  imports: [
    RouterOutlet,
    MatToolbarModule,
    MatIcon,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent {
  menuItems = signal<IMenu[]>([
    {
      text: 'products',
      url: 'products',
      icon: '',
    },
    {
      text: 'categories',
      url: 'categories',
      icon: '',
    },
  ]).asReadonly();
}
