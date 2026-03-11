import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../data/services/product.service';
import { ProductResponseDTO } from '../../data/interfaces/ProductResponseDTO';
import { CustomInputComponent } from '../../components/custom-input/custom-input.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-info',
  standalone: true,
  imports: [CommonModule, RouterLink, CustomInputComponent, FormsModule],
  templateUrl: './product-info.component.html',
  styleUrl: './product-info.component.less'
})
export class ProductInfoComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product: ProductResponseDTO | null = null;
  isLoading: boolean = true;
  quantity: number = 1;

  ngOnInit() {
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.loadProduct(+productId);
    }
  }

  loadProduct(id: number) {
    this.isLoading = true;
    this.productService.getProductById(id).subscribe({
      next: (data) => {
        this.product = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Ошибка загрузки товара:', error);
        this.isLoading = false;
      }
    });
  }

  addToCart() {
    console.log('Добавлено в корзину:', this.product?.productName, 'Количество:', this.quantity);
    // здесь будет логика добавления в корзину
  }
}
