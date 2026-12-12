import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { Observable } from 'rxjs';
import { Category, CreateCategory } from './categories.model';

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
  getAllCategories(): Observable<Category[]> {
    return this.apiService.getRequest<Category[]>('categories');
  }
}
