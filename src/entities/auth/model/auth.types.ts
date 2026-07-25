/** Type - Registration **/
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  // recaptcha?: string;
}
export interface RegisterError {
  errors: {
    status: number;
    field?: string;
    title: string;
  };
}
export interface RegisterResponse {
  accessToken: string;
  // user: User;
}

/** Type - Login **/
export interface LoginRequest {
  email: string;
  password: string;
  // recaptcha?: string;
}
export interface LoginError {
  errors: {
    status: number;
    field?: string;
    title: string;
  };
}
export interface LoginResponse {
  accessToken: string;
  // user: User;
}

/** Type - Refresh Access Token **/
export interface RefreshError {
  errors: {
    status: number;
    field?: string;
    title: string;
  };
}
export interface RefreshResponse {
  accessToken: string;
}
