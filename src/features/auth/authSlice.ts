import { createSlice } from "@reduxjs/toolkit";

import {
  registerUser,
  verifyRegister,
  loginUser,
  refreshAuth,
  logoutUser,
  resendOtp,
} from "./authThunk";
import type { AuthState } from "./auth.types";
import type { BackendError } from "../../shared/types/error.types";

const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: true,
  verificationId: null,
  loading: false,
  error: null,
  fieldErrors: null,
  isRefreshing: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearErrorField: (state) => {
      state.fieldErrors = null;
    },

    resetAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      state.fieldErrors = null;
    },
  },
  extraReducers: (builder) => {
    builder
      //=================================================================== РЕГИСТРАЦИЯ ПЕРВЫЙ ЭТАП
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.fieldErrors = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.verificationId = action.payload.verificationId;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;

        const payload = action.payload as BackendError | undefined;

        if (!payload) {
          state.error = "Client.ошибка регистрации";
          return;
        }

        if ("validationErrors" in payload && payload.validationErrors) {
          state.fieldErrors = payload.validationErrors;
          state.error = payload.message || "Проверьте введённые данные";
        } else {
          state.error = payload.message || "Ошибка регистрации";
          state.fieldErrors = null;
        }
      })
      //=================================================================== ПОДТВЕРЖДЕНИЕ РЕГИСТРАЦИИ (OTP КОД)
      .addCase(verifyRegister.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyRegister.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = {
          avatarUrl: action.payload.avatarUrl,
          email: action.payload.email,
          username: action.payload.username,
        };
        state.accessToken = action.payload.accessToken;
        state.error = null;
      })
      .addCase(verifyRegister.rejected, (state, action) => {
        state.loading = false;

        const payload = action.payload as BackendError | undefined;

        if (!payload) {
          state.error = "Client.ПОДТВЕРЖДЕНИЕ РЕГИСТРАЦИИ";
          return;
        }

        const hasFieldErrors =
          payload.validationErrors &&
          Object.keys(payload.validationErrors).length > 0; // Проверяю есть ли ключи в объекте

        if (hasFieldErrors) {
          state.fieldErrors = payload.validationErrors!;
        } else {
          state.error = payload.message || "Ошибка регистрации";
          state.fieldErrors = null;
        }
      })
      //=================================================================== ПОВТОРНЫЙ ЗАПРОС КОДА
      .addCase(resendOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resendOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(resendOtp.rejected, (state, action) => {
        state.loading = false;

        const payload = action.payload as BackendError | undefined;

        if (payload) {
          state.error = payload.message || "Ошибка повторной отправки кода";
        } else {
          state.error = "Неизвестная ошибка";
        }
      })

      //=================================================================== АВТОРИЗАЦИЯ
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.fieldErrors = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = {
          avatarUrl: action.payload.avatarUrl,
          email: null,
          username: action.payload.username,
        };
        state.accessToken = action.payload.accessToken;
        state.error = null;
        state.fieldErrors = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;

        const payload = action.payload as BackendError | undefined;

        if (!payload) {
          state.error = "Client.ошибка авторизации";
          return;
        }

        if ("validationErrors" in payload && payload.validationErrors) {
          state.fieldErrors = payload.validationErrors;
          state.error = payload.message || "Проверьте введённые данные";
        } else {
          state.error = payload.message || "Ошибка авторизации";
          state.fieldErrors = null;
        }
      })
      //=================================================================== ВОССТАНОВЛЕНИЕ АВТОРИЗАЦИИ (ОБНОВЛЕНИЕ СТРАНИЦЫ)
      .addCase(refreshAuth.pending, (state) => {
        state.loading = true;
      })

      .addCase(refreshAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.isRefreshing = true;
        state.accessToken = action.payload.accessToken;

        if (action.payload.username) {
          state.user = {
            avatarUrl: action.payload.avatarUrl,
            email: state.user?.email ?? null,
            username: action.payload.username,
          };
          console.log("Slice:", state.user.avatarUrl);
        }

        state.error = null;
      })

      .addCase(refreshAuth.rejected, (state) => {
        state.loading = false;
        state.isRefreshing = true;
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
      })

      //=================================================================== ВЫХОД
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
        state.verificationId = null;
        state.loading = false;
        state.error = null;
        state.fieldErrors = null;
      })

      .addCase(logoutUser.rejected, (state, action) => {
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
        state.verificationId = null;
        state.loading = false;

        const payload = action.payload as BackendError | undefined;
        state.error = payload?.message || "Ошибка при выходе из системы";
        state.fieldErrors = null;
      });
  },
});

export const { clearError, resetAuth, clearErrorField, setAccessToken } =
  authSlice.actions;
export default authSlice.reducer;
