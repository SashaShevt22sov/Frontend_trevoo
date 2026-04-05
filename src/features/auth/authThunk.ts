import { createAsyncThunk } from "@reduxjs/toolkit";

import { authApi } from "./authApi";

import type { BackendError } from "../../shared/types/error.types";
import type { AxiosError } from "axios";

import type {
  RegisterRequest,
  RegisterVerifyRequest,
  RegisterResponse,
  RegisterVerifyResponse,
  LoginRequest,
  LoginResponse,
  ResendOtpRequest,
  ResendOtpResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
} from "./auth.types";
import { resetAuth } from "./authSlice";

//=================================================================== РЕГИСТРАЦИЯ ПЕРВЫЙ ЭТАП
export const registerUser = createAsyncThunk<
  RegisterVerifyResponse,
  RegisterRequest,
  { rejectValue: BackendError }
>("auth/register", async (userData, { rejectWithValue }) => {
  try {
    const response = await authApi.register(userData);

    return response;
  } catch (error: any) {
    const backendError: BackendError = {
      message: error.response?.data?.message || "Ошибка сервера",
      error: error.response?.data?.error || "Server Error",
      status: error.response?.status || 500,
      validationErrors: error.response?.data?.validationErrors || {},
      timestamp: error.response?.data?.timestamp || new Date().toISOString(),
    };
    throw rejectWithValue(backendError);
  }
});

//=================================================================== ПОДТВЕРЖДЕНИЕ РЕГИСТРАЦИИ (OTP КОД)
export const verifyRegister = createAsyncThunk<
  RegisterResponse,
  RegisterVerifyRequest,
  { rejectValue: BackendError }
>(
  "auth/verifyRegister",
  async ({ verificationId, otpCode }, { rejectWithValue }) => {
    try {
      const response = await authApi.verifyRegister({
        verificationId,
        otpCode,
      });
      return response;
    } catch (error: any) {
      console.log(
        "Подтверждения otp 'Thunk' , чистая ошибка  ",
        error.response,
      );
      const backendError: BackendError = {
        message: error.response?.data?.message || "Ошибка сервера",
        error: error.response?.data?.error || "Server Error",
        status: error.response?.status || 500,
        validationErrors: error.response?.data?.validationErrors || {},
        timestamp: error.response?.data?.timestamp || new Date().toISOString(),
      };
      console.log(
        "Подтверждения otp 'Thunk' , ошибка типа 'backendError'  ",
        backendError,
      );
      throw rejectWithValue(backendError);
    }
  },
);
//=================================================================== ПОВТОРНЫЙ ЗАПРОС КОДА
export const resendOtp = createAsyncThunk<
  ResendOtpResponse,
  ResendOtpRequest,
  { rejectValue: BackendError }
>("auth/resendOtp", async (data, { rejectWithValue }) => {
  try {
    const response = await authApi.resendOtp(data);
    return response;
  } catch (error: any) {
    const backendError: BackendError = {
      message: error.response?.data?.message || "Ошибка сервера",
      error: error.response?.data?.error || "Server Error",
      status: error.response?.status || 500,
      validationErrors: error.response?.data?.validationErrors || {},
      timestamp: error.response?.data?.timestamp || new Date().toISOString(),
    };
    throw rejectWithValue(backendError);
  }
});

//=================================================================== АВТОРИЗАЦИЯ
export const loginUser = createAsyncThunk<
  LoginResponse,
  LoginRequest,
  { rejectValue: BackendError }
>("auth/login", async (userData, { rejectWithValue }) => {
  try {
    console.log("Данные Thunk авторизация", userData);
    const response = await authApi.login(userData);
    return response;
  } catch (error: any) {
    const backendError: BackendError = {
      message: error.response?.data?.message || "Ошибка сервера",
      error: error.response?.data?.error || "Server Error",
      status: error.response?.status || 500,
      validationErrors: error.response?.data?.validationErrors || {},
      timestamp: error.response?.data?.timestamp || new Date().toISOString(),
    };
    throw rejectWithValue(backendError);
  }
});

//=================================================================== ВОССТАНОВЛЕНИЕ АВТОРИЗАЦИИ (ОБНОВЛЕНИЕ СТРАНИЦЫ)

export const refreshAuth = createAsyncThunk<
  LoginResponse,
  void,
  { rejectValue: BackendError }
>("auth/refresh", async (_, { rejectWithValue }) => {
  try {
    const response = await authApi.refresh();
    console.log("Проверка токена", response);
    return response;
  } catch (error) {
    const axiosError = error as AxiosError<BackendError>;

    if (axiosError.response?.status === 401) {
      const data = axiosError.response.data;

      if (data?.code === "REFRESH_TOKEN_MISSING") {
        return rejectWithValue({
          timestamp: new Date().toISOString(),
          status: 401,
          error: "Unauthorized",
          message: data.message || "Refresh token отсутствует",
          code: "NO_REFRESH_TOKEN",
        });
      }

      return rejectWithValue({
        timestamp: new Date().toISOString(),
        status: 401,
        error: "Unauthorized",
        message: data?.message || "Сессия истекла",
        code: "REFRESH_FAILED",
      });
    }

    return rejectWithValue({
      timestamp: new Date().toISOString(),
      status: axiosError.response?.status || 500,
      error: axiosError.response?.statusText || "Unknown Error",
      message: axiosError.message || "Неизвестная ошибка",
      code: "UNKNOWN_ERROR",
    });
  }
});

//=================================================================== ВЫХОД
export const logoutUser = createAsyncThunk<
  void,
  void,
  { rejectValue: BackendError }
>("auth/logout", async (_, thunkAPI) => {
  try {
    await authApi.logout();
    console.log("Выход из системы выполнен успешно");

    thunkAPI.dispatch(resetAuth());

    return;
  } catch (error) {
    const axiosError = error as AxiosError<BackendError>;
    const payload = axiosError.response?.data;

    thunkAPI.dispatch(resetAuth());

    if (payload) {
      return thunkAPI.rejectWithValue(payload);
    }

    return thunkAPI.rejectWithValue({
      timestamp: "",
      status: 500,
      error: "Unknown",
      message: "Ошибка при выходе из системы",
    });
  }
});
//=================================================================== РЕСЕТ ПАРОЛЯ ЗАПРОС НА EMAIL

export const requestPasswordReset = createAsyncThunk<
  ResetPasswordResponse,
  ResetPasswordRequest,
  { rejectValue: BackendError }
>("auth/requestPasswordReset", async (data, { rejectWithValue }) => {
  try {
    const response = await authApi.resetPassword(data);
    return response.data;
  } catch (error: any) {
    console.log("Error с бэка ", error.response.data);
    const msg =
      error.response?.data || "Не удалось отправить письмо. Попробуйте позже.";
    return rejectWithValue(msg);
  }
});
