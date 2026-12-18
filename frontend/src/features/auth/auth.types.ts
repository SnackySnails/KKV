export interface User {
  id: string;
  email: string;
  full_name: string;
  company_name: string | null;
}

export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
  company_name?: string | null;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}
