import { Routes } from '@angular/router';
import { StaffComponent } from './shared/staff/staff';
import { Login } from './shared/login/login';
import { RegistroComponent } from './shared/registro/registro';
import { authGuard } from './guards/auth-guard-guard';

export const routes: Routes = [

    {path:'futurama', component:StaffComponent, canActivate:[authGuard]},
    {path:'login', component:Login},
    {path:'registro', component:RegistroComponent}

];
