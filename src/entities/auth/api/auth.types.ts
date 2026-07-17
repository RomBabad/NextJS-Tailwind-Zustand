/**
 *  Типы - Вход
 */
export interface LoginRequest {
  email: string;
  password: string;
  recaptcha?: string;
}
export interface LoginError {
  errors: {
    status: number;
    title: string;
  }[];
}
export interface LoginResponse {
  status: string;
}

/**
 *  Типы - Регистрация
 */
export interface RegisterRequest {
  firstname: string;
  email: string;
  password: string;
  recaptcha?: string;
}
export interface RegisterError {
  errors: {
    status: number;
    field?: string;
    title: string;
  };
}
export interface RegisterResponse {
  status: string;
}
