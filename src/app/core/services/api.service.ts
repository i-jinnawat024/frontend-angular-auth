import { Injectable, InjectionToken, inject } from '@angular/core';
import {
  HttpClient,
  HttpContext,
  HttpHeaders,
  HttpParams,
} from '@angular/common/http';

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL');

type Dict = Record<string, any>;

export interface RequestOptions {
  headers?: HttpHeaders | Record<string, string>;
  params?: HttpParams | Dict;
  withCredentials?: boolean;
  context?: HttpContext;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = (inject(API_BASE_URL, { optional: true }) ?? '').replace(/\/+$/, '');

  private buildUrl(path: string): string {
    const clean = path.replace(/^\/+/, '');
    return this.baseUrl ? `${this.baseUrl}/${clean}` : `/${clean}`;
  }

  private toHttpHeaders(h?: HttpHeaders | Record<string, string>): HttpHeaders | undefined {
    if (!h) return undefined;
    return h instanceof HttpHeaders ? h : new HttpHeaders(h);
  }

  private toHttpParams(p?: HttpParams | Dict): HttpParams | undefined {
    if (!p) return undefined;
    if (p instanceof HttpParams) return p;

    let params = new HttpParams();
    Object.entries(p)
      .filter(([, v]) => v !== null && v !== undefined)
      .forEach(([k, v]) => {
        if (Array.isArray(v)) {
          v.forEach((item) => (params = params.append(k, String(item))));
        } else if (typeof v === 'object') {
          params = params.set(k, JSON.stringify(v));
        } else {
          params = params.set(k, String(v));
        }
      });
    return params;
  }

  get<T>(path: string, options: RequestOptions = {}) {
    return this.http.get<T>(this.buildUrl(path), {
      ...options,
      headers: this.toHttpHeaders(options.headers),
      params: this.toHttpParams(options.params),
    });
  }

  post<T>(path: string, body?: any, options: RequestOptions = {}) {
    return this.http.post<T>(this.buildUrl(path), body, {
      ...options,
      headers: this.toHttpHeaders(options.headers),
      params: this.toHttpParams(options.params),
    });
  }

  put<T>(path: string, body?: any, options: RequestOptions = {}) {
    return this.http.put<T>(this.buildUrl(path), body, {
      ...options,
      headers: this.toHttpHeaders(options.headers),
      params: this.toHttpParams(options.params),
    });
  }

  patch<T>(path: string, body?: any, options: RequestOptions = {}) {
    return this.http.patch<T>(this.buildUrl(path), body, {
      ...options,
      headers: this.toHttpHeaders(options.headers),
      params: this.toHttpParams(options.params),
    });
  }

  delete<T>(path: string, options: RequestOptions = {}) {
    return this.http.delete<T>(this.buildUrl(path), {
      ...options,
      headers: this.toHttpHeaders(options.headers),
      params: this.toHttpParams(options.params),
    });
  }
}
