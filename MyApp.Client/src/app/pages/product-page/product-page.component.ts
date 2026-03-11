import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';
import { ProductInfoComponent } from '../../components/product-info/product-info.component';
import { TuiBreadcrumbs } from '@taiga-ui/kit';
import { TuiLink } from '@taiga-ui/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ProductInfoComponent,
    TuiBreadcrumbs,
    TuiLink,
    RouterLink
  ],
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.less'
})
export class ProductPageComponent {
  protected items = [
    { caption: 'PixelPort', routerLink: '/' },
    { caption: 'Каталог', routerLink: '/catalog' },
    { caption: 'Товар', routerLink: '' } 
  ];
}
