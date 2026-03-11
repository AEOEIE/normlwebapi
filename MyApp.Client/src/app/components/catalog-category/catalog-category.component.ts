import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryResponseDTO } from '../../data/interfaces/CategoryResponseDTO';  
@Component({
  selector: 'app-catalog-category',
  standalone: true,
  imports: [],
  templateUrl: './catalog-category.component.html',
  styleUrl: './catalog-category.component.less'
})
export class CatalogCategoryComponent {
  @Input() category!: CategoryResponseDTO; 
  @Input() productCount: number = 0;
  @Output() categorySelected = new EventEmitter<string>(); 

  constructor(private router: Router) { }

  onCategoryClick() {
    this.categorySelected.emit(this.category.id);  
  }
}
