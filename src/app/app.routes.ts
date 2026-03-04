import { Routes } from '@angular/router';
import { Layout } from './layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'communication',
        loadComponent: () =>
          import('./pages/communication/communication').then((m) => m.Communication,),
      },
      {
        path: 'chart',
        loadComponent: () =>
          import('./pages/chart/chart').then((m) => m.Chart,),
      },
      {
        path: 'signal',
        loadComponent: () =>
          import('./pages/signal/signal').then((m) => m.Signal),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
];
