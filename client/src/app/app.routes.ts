import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { MyListings } from './pages/my-listings/my-listings';
import { Register } from './pages/register/register';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'my-listings', component: MyListings, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
