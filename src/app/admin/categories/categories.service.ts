import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { map, Observable } from 'rxjs';
import { Category, CreateCategory, UpdateCategory } from './categories.model';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private apiService = inject(ApiService);

  addCategory(category: CreateCategory): Observable<Category> {
    return this.apiService.postRequest<Category, CreateCategory>(
      'categories',
      category,
    );
  }
  updateCategory(category: UpdateCategory): Observable<Category> {
    return this.apiService.patchRequest<Category, UpdateCategory>(
      `categories/${category?.id}`,
      category,
    );
  }
  removeCategory(id: string): Observable<any> {
    return this.apiService.deleteRequest(`categories/${id}`);
  }
  getAllCategories(): Observable<Category[]> {
    return this.apiService.getRequest<Category[]>('categories').pipe(
      map((data) => {
        if (!data) {
          return [];
        }
        return Object.entries(data)?.map(([id, category]) => ({
          ...category,
          id,
        }));
      }),
    );
  }
}
