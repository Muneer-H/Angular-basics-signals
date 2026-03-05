import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'linked-signal',
    pathMatch: 'full',
  },
  {
    path: 'linked-signal',
    loadComponent: () =>
      import('./components/linked-signal/linked-signal').then((m) => m.LinkedSignal),
  },
  {
    path: 'selectors',
    loadComponent: () => import('./components/selectors/selectors').then((m) => m.Selectors),
  },
  {
    path: 'output',
    loadComponent: () => import('./components/outputs/outputs').then((m) => m.Outputs),
  },
  {
    path: 'content',
    loadComponent: () =>
      import('./components/content/child-content/child-content').then((m) => m.ChildContent),
  },
];
