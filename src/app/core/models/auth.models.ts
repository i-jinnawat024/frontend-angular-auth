export interface LoginRequest {
  username?: string;
  email?: string;
  password: string;
}

export interface AuthUser {
  id?: string | number;
  email?: string;
  name?: string;
  [key: string]: any;
}

export interface LoginResponse {
  accessToken?: string;
  refreshToken?: string;
  token?: string; // some APIs return a single field
  user?: AuthUser;
  [key: string]: any;
}
