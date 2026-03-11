import { Component } from '@angular/core';

import { HeaderComponent } from '../../components/header/header.component';
import { ProductCardListComponent } from '../../components/product-card-list/product-card-list.component';
import { CommonModule, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TuiLink } from '@taiga-ui/core';
import { TuiBreadcrumbs } from '@taiga-ui/kit';
@Component({
  selector: 'app-search-page',
  imports: [
    HeaderComponent,
    ProductCardListComponent,
    CommonModule,
    NgFor,
    RouterLink,
    TuiBreadcrumbs,
    TuiLink,
  ],
  templateUrl: './catalog-page.component.html',
  styleUrl: './catalog-page.component.less',
})
export class CatalogPage {
  protected items = [
    {
      caption: 'PixelPort',
      routerLink: '/catalog-categories',
    },
    {
      caption: 'Каталог',
      routerLink: '/catalog',
      routerLinkActiveOptions: { exact: true },
    },
  ];
}
