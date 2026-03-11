import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, combineLatest, takeUntil, debounceTime } from 'rxjs';
import { ProductFilterParams } from '../../data/interfaces/ProductFilterParams';
import { ProductResponseDTO } from '../../data/interfaces/ProductResponseDTO';
import { FilterSortService } from '../../data/services/filter-sort.service';
import { LoadingService } from '../../data/services/loading.service';
import { ProductService } from '../../data/services/product.service';
import { SearchService } from '../../data/services/search.service';
import { ProductCardComponent } from '../product-card/product-card.component';
import { FilterSortComponent } from '../filter-sort/filter-sort.component';

@Component({
  selector: 'app-product-card-list',
  standalone: true,
  imports: [ProductCardComponent, FilterSortComponent],
  templateUrl: './product-card-list.component.html',
  styleUrl: './product-card-list.component.less',
})
export class ProductCardListComponent {
  // Сервисы
  private productService = inject(ProductService);
  private loadingService = inject(LoadingService);
  private searchService = inject(SearchService);
  private filterSortService = inject(FilterSortService);
  private router = inject(Router);
  private destroy$ = new Subject<void>();
  private currentFilters: ProductFilterParams = {};
  isProductsLoading = this.loadingService.isProductsLoading;
  products: ProductResponseDTO[] = [];
  protected maxAvailablePrice = 0;
  ngOnInit() {
    this.subscribeToAllFilters();
    this.loadProducts();
  }
  private subscribeToAllFilters() {
    // Объединяем все потоки фильтров в один
    combineLatest([
      this.searchService.search$,
      this.filterSortService.sorting$,
      this.filterSortService.filter$,
    ])
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(300) // дебаунс для всех фильтров
      )
      .subscribe(([search, sorting, filters]) => {
        // Собираем все параметры в один объект
        this.currentFilters = {
          search: search || undefined, // преобразуем пустую строку в undefined
          sortBy: sorting.sortBy as 'name' | 'price' | 'rate' | 'createdDate',
          sortDesc: sorting.sortDesc,
          manufacturerIds: filters.manufacturerIds.length > 0 ? filters.manufacturerIds : undefined,
          categoryId: filters.categoryId ? filters.categoryId : undefined,
          minPrice: filters.minPrice || undefined,
          maxPrice: filters.maxPrice || undefined,
        };
        this.loadProducts(this.currentFilters);
      });
  }
  loadProducts(params?: ProductFilterParams) {
    this.loadingService.setProductsLoading(true);
    this.productService.getAllProducts(params).subscribe({
      next: (products) => {
        this.products = products;
        this.calculatePriceRange(products);
        this.loadingService.setProductsLoading(false);
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loadingService.setProductsLoading(false);
      },
    });
  }
  private calculatePriceRange(products: ProductResponseDTO[]) {
    if (products.length === 0) {
      this.maxAvailablePrice = 0;
      return;
    }
    const prices = products.map((product) => product.price);
    this.maxAvailablePrice = Math.max(...prices);
  }
}
