import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
import { TokenService } from './token.service';
import { LoginRequest, LoginResponse, AuthUser } from '../models/auth.models';
import { map, tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(ApiService);
  private tokens = inject(TokenService);
  private router = inject(Router);

  user = signal<AuthUser | null>(null);
  isAuthenticated = signal<boolean>(!!this.tokens.accessToken);

  login(payload: LoginRequest) {
    const body = payload.username
      ? { username: payload.username, password: payload.password }
      : { email: payload.email ?? '', password: payload.password };
    return this.api.post<LoginResponse>('/auth/login', body).pipe(
      tap((res) => {
        const access = res.accessToken || res.token || '';
        const refresh = res.refreshToken || '';
        if (access) this.tokens.accessToken = access;
        if (refresh) this.tokens.refreshToken = refresh || null;
        if (res.user) this.user.set(res.user);
        this.isAuthenticated.set(!!access);
      }),
      map((res) => res)
    );
  }

  logout(options: { redirectTo?: string } = {}) {
    this.tokens.clear();
    this.user.set(null);
    this.isAuthenticated.set(false);
    if (options.redirectTo) {
      this.router.navigateByUrl(options.redirectTo);
    }
  }
}
