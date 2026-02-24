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
    path: 'forms-signals',
    loadComponent: () =>
      import('./components/forms-signals/forms-signals').then((m) => m.FormsSignals),
  },
];
