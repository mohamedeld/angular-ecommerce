import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiService } from '../../core/services/api.service';
import {
  CreateProduct,
  Product,
  UpdateProduct,
} from '../../shared/models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiService = inject(ApiService);

  addProduct(product: CreateProduct): Observable<Product> {
    return this.apiService.postRequest<Product, CreateProduct>(
      'products',
      product,
    );
  }
  updateProduct(product: UpdateProduct): Observable<Product> {
    return this.apiService.patchRequest<Product, UpdateProduct>(
      `products/${product?.id}`,
      product,
    );
  }
  removeProduct(id: string): Observable<any> {
    return this.apiService.deleteRequest(`categories/${id}`);
  }
  getAllCategories(): Observable<Product[]> {
    return this.apiService.getRequest<Product[]>('products').pipe(
      map((data) => {
        if (!data) {
          return [];
        }
        return Object.entries(data)?.map(([id, product]) => ({
          ...product,
          id,
        }));
      }),
    );
  }
}
