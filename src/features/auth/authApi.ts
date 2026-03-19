import { api } from "../../api/api";

import type {
  RegisterRequest,
  RegisterVerifyRequest,
  LoginRequest,
  ResendOtpRequest,
  ResendOtpResponse,
  ResetPasswordRequest,
} from "./auth.types";

export const authApi = {
  //=================================================================== РЕГИСТРАЦИЯ ПЕРВЫЙ ЭТАП
  register: async (data: RegisterRequest) => {
    const response = await api.post("/auth/registerUser", data);
    return response.data;
  },

  //=================================================================== ПОДТВЕРЖДЕНИЕ РЕГИСТРАЦИИ (OTP КОД)
  verifyRegister: async (data: RegisterVerifyRequest) => {
    const response = await api.post("/auth/verifyRegister", data);
    return response.data;
  },

  //=================================================================== ПОВТОРНЫЙ ЗАПРОС КОДА
  resendOtp: async (data: ResendOtpRequest) => {
    const response = await api.post("/auth/resend-otp", data);
    return response.data as ResendOtpResponse;
  },

  //=================================================================== АВТОРИЗАЦИЯ
  login: async (data: LoginRequest) => {
    console.log("Данные Api  авторизация", data);
    const response = await api.post("/auth/loginUser", data);
    return response.data;
  },

  //=================================================================== ВОССТАНОВЛЕНИЕ АВТОРИЗАЦИИ (ОБНОВЛЕНИЕ СТРАНИЦЫ)
  refresh: async () => {
    const response = await api.post("/auth/refresh");
    console.log("Api avatar", response.data);
    return response.data;
  },

  //=================================================================== ВЫХОД
  logout: async () => {
    const response = await api.post("/auth/logout");
    return response.data;
  },

  //============================================================== РЕСЕТ ПАРОЛЯ ЗАПРОС НА EMAIL
  resetPassword: async (data: ResetPasswordRequest) => {
    const response = await api.post("/auth/reset-password", data);
    return response.data;
  },
};
