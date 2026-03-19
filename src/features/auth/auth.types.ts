/*============================================= Регистрация */
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface RegisterForm extends RegisterRequest {
  confirmPassword: string;
}

export interface RegisterResponse {
  email: string;
  username: string;
  accessToken: string;
  avatarUrl: string;
}

/*=============================================  Вериф */
export interface RegisterVerifyRequest {
  verificationId: string;
  otpCode: string;
}

export interface RegisterVerifyResponse {
  verificationId: string;
  response: boolean;
  message: string;
}

/*============================================= Повторная отправка кода */
export interface ResendOtpRequest {
  verificationId: string;
}
export interface ResendOtpResponse {
  message: string;
  nextResendIn: number;
}

/*============================================= Авторизация */
export interface LoginRequest {
  email: string;
  password: string;
}
export interface LoginResponse {
  username: string;
  accessToken: string;
  avatarUrl: string;
}

/*============================================= Ресет пароль */
export interface ResetPasswordRequest {
  email: string;
}

export interface ResetPasswordResponse {
  success: boolean;
  message: string;
}

/*============================================= USer */

export interface User {
  email: string | null;
  username: string | null;
  avatarUrl: string;
}

/*============================================= Состояние авторизации*/
export interface AuthState {
  user: User | null;
  verificationId: string | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  fieldErrors: Record<string, string> | null;
  isRefreshing: boolean;
}
