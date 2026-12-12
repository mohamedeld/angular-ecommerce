import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

interface ApiOptions {
  params?: HttpParams | Record<string, string | number | boolean>;
  headers?: HttpHeaders | Record<string, string | string[]>;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  // GET
  getRequest<T>(endpoint: string, options?: ApiOptions): Observable<T> {
    return this.httpClient.get<T>(`${this.baseUrl}${endpoint}.json`, {
      ...options,
      headers: this.getDefaultHeaders(options?.headers),
    });
  }

  // POST
  postRequest<T, B = unknown>(
    endpoint: string,
    body: B,
    options?: ApiOptions,
  ): Observable<T> {
    return this.httpClient.post<T>(`${this.baseUrl}${endpoint}.json`, body, {
      ...options,
      headers: this.getDefaultHeaders(options?.headers),
    });
  }

  // PUT
  putRequest<T, B = unknown>(
    endpoint: string,
    body: B,
    options?: ApiOptions,
  ): Observable<T> {
    return this.httpClient.put<T>(`${this.baseUrl}${endpoint}.json`, body, {
      ...options,
      headers: this.getDefaultHeaders(options?.headers),
    });
  }

  // PATCH
  patchRequest<T, B = unknown>(
    endpoint: string,
    body: Partial<B>,
    options?: ApiOptions,
  ): Observable<T> {
    return this.httpClient.patch<T>(`${this.baseUrl}${endpoint}.json`, body, {
      ...options,
      headers: this.getDefaultHeaders(options?.headers),
    });
  }

  // DELETE
  deleteRequest<T>(endpoint: string, options?: ApiOptions): Observable<T> {
    return this.httpClient.delete<T>(`${this.baseUrl}${endpoint}.json`, {
      ...options,
      headers: this.getDefaultHeaders(options?.headers),
    });
  }

  private getDefaultHeaders(
    customHeaders?: HttpHeaders | Record<string, string | string[]>,
  ): HttpHeaders {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    if (customHeaders instanceof HttpHeaders) {
      customHeaders.keys().forEach((key) => {
        headers = headers.set(key, customHeaders.getAll(key) ?? []);
      });
    } else if (customHeaders) {
      Object.entries(customHeaders).forEach(([key, value]) => {
        headers = headers.set(key, value);
      });
    }

    return headers;
  }
}
