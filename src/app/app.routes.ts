import { Routes } from '@angular/router';
import { CandidatosListComponent } from './candidatos-list/candidatos-list.component';

export const routes: Routes = [
  { path: '', component: CandidatosListComponent },
  { path: 'candidatos', component: CandidatosListComponent },
  {
    path: 'candidatos/nuevo',
    loadComponent: () =>
      import('./candidatos-form/candidatos-form.component')
        .then(m => m.CandidatosFormComponent)
  },
  {
    path: 'candidatos/editar/:id',
    loadComponent: () =>
      import('./candidatos-form/candidatos-form.component')
        .then(m => m.CandidatosFormComponent)
  },
  {
    path: 'candidatos/:id',
    loadComponent: () =>
      import('./candidatos-details/candidatos-details.component')
        .then(m => m.CandidatosDetailsComponent)
  }
];