import { Routes } from '@angular/router';

import { Characterdetails } from './components/characterdetails/characterdetails';
import { Characterfilter } from './components/characterfilter/characterfilter';
import { Characterlist } from './components/characterlist/characterlist';

export const routes: Routes = [
  { path: '', redirectTo: 'characters', pathMatch: 'full' },
  { path: 'characters', component: Characterlist },
  { path: 'house', component: Characterfilter },
  { path: 'character/:id', component: Characterdetails },
];
