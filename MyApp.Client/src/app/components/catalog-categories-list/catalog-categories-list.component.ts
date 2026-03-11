import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CatalogCategoryComponent } from '../catalog-category/catalog-category.component';
import { FilterSortService } from '../../data/services/filter-sort.service';
import { ProductService } from '../../data/services/product.service';  
import { CategoryResponseDTO } from '../../data/interfaces/CategoryResponseDTO';

@Component({
  selector: 'app-catalog-categories-list',
  standalone: true,
  imports: [CommonModule, CatalogCategoryComponent],
  templateUrl: './catalog-categories-list.component.html',
  styleUrl: './catalog-categories-list.component.less'
})
export class CatalogCategoriesListComponent implements OnInit {
  private filterSortService = inject(FilterSortService);
  private productService = inject(ProductService);  
  private router = inject(Router);

  categories: CategoryResponseDTO[] = [];
  productCounts: Map<string, number> = new Map(); 
  isLoading: boolean = true;

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.isLoading = true;
    this.filterSortService.getAllCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
        this.loadProductCounts();
      },
      error: (error) => {
        console.error('Ошибка загрузки категорий:', error);
        this.isLoading = false;
      }
    });
  }

  loadProductCounts() {
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.categories.forEach(category => {
          const count = products.filter(p => p.categoryID === Number(category.id)).length;
          this.productCounts.set(category.id, count);
        });
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Ошибка загрузки товаров:', error);
        this.isLoading = false;
      }
    });
  }

  getProductCount(categoryId: string): number {
    return this.productCounts.get(categoryId) || 0;
  }

  onCategorySelected(categoryId: string) {
    this.router.navigate(['/catalog'], {
      queryParams: { categoryId: categoryId }
    });
  }
}
