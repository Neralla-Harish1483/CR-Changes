import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Login } from './components/login/login';
import { Apiservice } from './services/apiservice';
import { Api } from './components/api/api';

export const routes: Routes = [
    {path: '', redirectTo:'login', pathMatch:'full'}, // it will act as default here.
    {path:"dashboard",component:Dashboard},
    {path:"login",component:Login},
    {path:"api",component:Api}
];
