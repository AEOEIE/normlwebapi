import { Routes } from '@angular/router';
import { AuthPageComponent } from './pages/auth-page/auth-page.component';
import { CatalogPage } from './pages/catalog-page/catalog-page.component';
import { CatalogCategoryPageComponent } from './pages/catalog-category-page/catalog-category-page.component';
import { ProductPageComponent } from './pages/product-page/product-page.component';
import { LoginFormComponent } from './components/login-form/login-form.component';
import { RegistrationFormComponent } from './components/registration-form/registration-form.component';
import { authRedirectGuard } from './core/guards/auth-redirect-guard';

export const routes: Routes = [
  {
    path: 'auth',
    component: AuthPageComponent,
    canActivate: [authRedirectGuard],
    children: [
      { path: 'login', component: LoginFormComponent },
      { path: 'register', component: RegistrationFormComponent },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ]
  },
  { path: 'catalog', component: CatalogPage },
  { path: 'catalog-categories', component: CatalogCategoryPageComponent },
  { path: 'product/:id', component: ProductPageComponent },
  { path: '', redirectTo: '/catalog-categories', pathMatch: 'full' }
];
