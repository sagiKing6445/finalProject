import { Login } from '../components/login/login';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Main } from '../components/main/main';
import { Members } from '../components/members/members';
import { Header } from '../components/header/header';
export const routes: Routes = 
[ { path: '', component: Login },
  { path: 'Main', component: Main },
  {path: 'Header', component: Header , children:[{path: 'Members',component: Members}]}


];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
