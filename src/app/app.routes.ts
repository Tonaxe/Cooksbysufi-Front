import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./core/layout/main-layout/main-layout.component').then((m) => m.MainLayout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Inicio | Coocksbysufi',
        loadComponent: () =>
          import('./features/home/pages/home-page/home-page.component').then(
            (m) => m.HomePage,
          ),
      },
      {
        path: 'shop',
        title: 'Tienda | Coocksbysufi',
        loadComponent: () =>
          import('./features/shop/pages/shop-page/shop-page.component').then(
            (m) => m.ShopPage,
          ),
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];
