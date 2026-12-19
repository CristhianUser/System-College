import { Routes } from '@angular/router';
import { Shell } from './layout/shell/shell';
import { Login } from './pages/login/login';
import { Matricula } from './pages/matricula/matricula';

// En React: <Routes><Route path="login" ... /><Route element={<Shell />}><Route path="matricula" ... /></Route></Routes>
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: '',
    component: Shell,
    children: [{ path: 'matricula', component: Matricula }],
  },
  { path: '**', redirectTo: 'login' },
];
