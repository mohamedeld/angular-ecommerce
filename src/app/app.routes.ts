import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'public',
    loadChildren: () =>
      import('./public/public-routing').then((m) => m.PublicRoutes),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./account/login/login.component').then((c) => c.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./account/register/register.component').then(
        (c) => c.RegisterComponent,
      ),
  },
  {
    path: 'forget-password',
    loadComponent: () =>
      import('./account/forget-password/forget-password.component').then(
        (c) => c.ForgetPasswordComponent,
      ),
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./admin/admin.component').then((c) => c.AdminComponent),
    children: [
      {
        path: 'categories',
        loadComponent: () =>
          import('./admin/categories/categories.component').then(
            (c) => c.CategoriesComponent,
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./admin/products/products.component').then(
            (c) => c.ProductsComponent,
          ),
      },
      { path: '', redirectTo: 'categories', pathMatch: 'full' },
    ],
  },

  {
    path: '',
    redirectTo: '/public',
    pathMatch: 'full',
  },
];
