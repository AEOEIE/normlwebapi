import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';
import { CatalogCategoriesListComponent } from '../../components/catalog-categories-list/catalog-categories-list.component';
import { TuiBreadcrumbs } from '@taiga-ui/kit';
import { TuiLink } from '@taiga-ui/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-catalog-category-page',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    CatalogCategoriesListComponent,
    TuiBreadcrumbs,
    TuiLink,
    RouterLink
  ],
  templateUrl: './catalog-category-page.component.html',
  styleUrl: './catalog-category-page.component.less'
})
export class CatalogCategoryPageComponent {
  protected items = [
    { caption: 'PixelPort', routerLink: '/' },
    { caption: 'Категории', routerLink: '/catalog-categories' }
  ];
}
