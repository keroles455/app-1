import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Portfolio } from './components/portfolio/portfolio';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {path : 'home' , component: Home},
  {path : 'about' , component: About},
  {path : 'contact' , component: Contact},
  {path : 'portfolio' , component: Portfolio},
  {path : '**' , component: Home},
  {
  path: 'portfolio',
  component: Portfolio,
  data: { title: 'Portfolio ' }
},
{
  path: 'home',
  component:Home ,
  data: { title: 'Home' }
},{
  path: 'about',
  component: About,
  data: { title: 'about ' }
},
{
  path: 'contact',
  component: Contact,
  data: { title: 'contact ' }
}
  // Add other routes here as needed

];

