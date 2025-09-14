import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TokenService {
  private ACCESS = 'access_token';
  private REFRESH = 'refresh_token';

  get accessToken(): string | null {
    return localStorage.getItem(this.ACCESS);
  }
  set accessToken(v: string | null) {
    if (v == null) localStorage.removeItem(this.ACCESS);
    else localStorage.setItem(this.ACCESS, v);
  }

  get refreshToken(): string | null {
    return localStorage.getItem(this.REFRESH);
  }
  set refreshToken(v: string | null) {
    if (v == null) localStorage.removeItem(this.REFRESH);
    else localStorage.setItem(this.REFRESH, v);
  }

  clear() {
    this.accessToken = null;
    this.refreshToken = null;
  }
}

