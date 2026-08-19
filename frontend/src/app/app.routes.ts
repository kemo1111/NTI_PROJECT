import { Routes } from '@angular/router';
import { MedicinesComponent } from './pages/medicines/medicines';
import { CategoriesComponent } from './pages/categories/categories';

export const routes: Routes = [
  { path: 'categories', component: CategoriesComponent },
  { path: 'medicines', component: MedicinesComponent },
  { path: '', redirectTo: 'categories', pathMatch: 'full' }
];