//import { HttpClient } from '@angular/common/http';
//import { inject, Injectable } from '@angular/core';
//import { BehaviorSubject, Observable } from 'rxjs';
//import { API_CONFIG } from '../../config/api.confing';
//import { CategoryResponseDTO } from '../interfaces/CategoryResponseDTO';
//import { ManufacturerResponseDTO } from '../interfaces/ManufacturerResponseDTO';

//@Injectable({
//  providedIn: 'root',
//})
//export class FilterSortService {
//  sortSubject = new BehaviorSubject<{ sortBy: string; sortDesc: boolean }>({
//    sortBy: 'name',
//    sortDesc: false,
//  });
//  filterSubject = new BehaviorSubject<{
//    manufacturerIds: number[];
//    categoryId: number | null;
//    minPrice: number | null;
//    maxPrice: number | null;
//  }>({
//    manufacturerIds: [],
//    categoryId: null,
//    minPrice: null,
//    maxPrice: null,
//  });
//  // Сервис
//  private http = inject(HttpClient);
//  baseApiUrl = API_CONFIG.baseUrl;
//  sorting$ = this.sortSubject.asObservable();
//  filter$ = this.filterSubject.asObservable();
//  setSorting(sorting: { sortBy: string; sortDesc: boolean }) {
//    this.sortSubject.next(sorting);
//  }
//  getAllManufacturers(): Observable<ManufacturerResponseDTO[]> {
//    return this.http.get<ManufacturerResponseDTO[]>(
//      `${this.baseApiUrl}ProductAPI/getmanufacturers`
//    );
//  }
//  setManufacturerFilter(manufacturerIds: number[]) {
//    this.filterSubject.next({
//      ...this.filterSubject.value,
//      manufacturerIds: manufacturerIds,
//    });
//  }
//  getAllCategories(): Observable<CategoryResponseDTO[]> {
//    return this.http.get<CategoryResponseDTO[]>(`${this.baseApiUrl}ProductAPI/getcategories`);
//  }
//  setCategoryFilter(categoryId: number) {
//    if (categoryId === -1) {
//      this.filterSubject.next({
//        ...this.filterSubject.value,
//        categoryId: null,
//      });
//    } else {
//      this.filterSubject.next({
//        ...this.filterSubject.value,
//        categoryId: categoryId,
//      });
//    }
//  }
//  setPriceFilter(priceFilter: { minPrice: number | null; maxPrice: number | null }) {
//    this.filterSubject.next({
//      ...this.filterSubject.value,
//      minPrice: priceFilter.minPrice,
//      maxPrice: priceFilter.maxPrice,
//    });
//  }
//}
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { API_CONFIG } from '../../config/api.confing';
import { CategoryResponseDTO } from '../interfaces/CategoryResponseDTO';
import { ManufacturerResponseDTO } from '../interfaces/ManufacturerResponseDTO';
import { ProductResponseDTO } from '../interfaces/ProductResponseDTO';  

@Injectable({
  providedIn: 'root',
})
export class FilterSortService {
  sortSubject = new BehaviorSubject<{ sortBy: string; sortDesc: boolean }>({
    sortBy: 'name',
    sortDesc: false,
  });

  filterSubject = new BehaviorSubject<{
    manufacturerIds: number[];
    categoryId: number | null;
    minPrice: number | null;
    maxPrice: number | null;
  }>({
    manufacturerIds: [],
    categoryId: null,
    minPrice: null,
    maxPrice: null,
  });

  private http = inject(HttpClient);
  baseApiUrl = API_CONFIG.baseUrl;

  sorting$ = this.sortSubject.asObservable();
  filter$ = this.filterSubject.asObservable();

  setSorting(sorting: { sortBy: string; sortDesc: boolean }) {
    this.sortSubject.next(sorting);
  }
  getAllManufacturers(): Observable<ManufacturerResponseDTO[]> {
    return this.http.get<ProductResponseDTO[]>(`${this.baseApiUrl}ProductAPI`).pipe(
      map(products => {
        const manufacturersMap = new Map<number, string>();
        products.forEach(p => {
          if (!manufacturersMap.has(p.manufacturerID)) {
            manufacturersMap.set(p.manufacturerID, p.manufacturerName);
          }
        });
        return Array.from(manufacturersMap.entries()).map(([id, name]) => ({
          id,
          manufacturerName: name
        }));
      })
    );
  }

  setManufacturerFilter(manufacturerIds: number[]) {
    this.filterSubject.next({
      ...this.filterSubject.value,
      manufacturerIds: manufacturerIds,
    });
  }
  getAllCategories(): Observable<CategoryResponseDTO[]> {
    return this.http.get<ProductResponseDTO[]>(`${this.baseApiUrl}ProductAPI`).pipe(
      map(products => {
        const categoriesMap = new Map<number, string>();
        products.forEach(p => {
          if (!categoriesMap.has(p.categoryID)) {
            categoriesMap.set(p.categoryID, p.categoryName);
          }
        });

        return Array.from(categoriesMap.entries()).map(([id, name]) => ({
          id: id.toString(),
          categoryName: name
        }));
      })
    );
  }

  setCategoryFilter(categoryId: number) {
    if (categoryId === -1) {
      this.filterSubject.next({
        ...this.filterSubject.value,
        categoryId: null,
      });
    } else {
      this.filterSubject.next({
        ...this.filterSubject.value,
        categoryId: categoryId,
      });
    }
  }

  setPriceFilter(priceFilter: { minPrice: number | null; maxPrice: number | null }) {
    this.filterSubject.next({
      ...this.filterSubject.value,
      minPrice: priceFilter.minPrice,
      maxPrice: priceFilter.maxPrice,
    });
  }
}
