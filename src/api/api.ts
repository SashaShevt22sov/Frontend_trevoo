import axios from "axios";
import { store } from "./../app/store/store";
import { setAccessToken } from "./../features/auth/authSlice";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// ------------------------------------ axios запрос
api.interceptors.request.use(
  (config) => {
    const token = store.getState().auth.accessToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// ------------------------------------ axios ответ
let isRefreshing = false;
let refreshPromise: Promise<string> | null = null;

api.interceptors.response.use(
  (response) => {
    console.log("[Interceptor] ✅ Response success:", response.config.url);
    return response;
  },

  async (error) => {
    const originalRequest = error.config;
    console.log(
      "[Interceptor] ⚠️ Response error:",
      error.response?.status,
      originalRequest.url,
    );

    // Проверяем, что ошибка 401 и не /auth/refresh
    if (
      error.response?.status !== 401 ||
      originalRequest.url.includes("/auth/refresh")
    ) {
      console.log("[Interceptor] ❌ Не 401 или это запрос refresh, отклоняем");
      return Promise.reject(error);
    }

    // Проверяем, был ли уже retry
    if (originalRequest._retry) {
      console.log("[Interceptor] ⚠️ Запрос уже ретраился, отклоняем");
      return Promise.reject(error);
    }

    originalRequest._retry = true;
    console.log("[Interceptor] 🔁 Помечаем запрос как _retry = true");

    try {
      // Если refresh ещё не выполняется, запускаем
      if (!isRefreshing) {
        console.log("[Interceptor] ⏳ Запуск refresh токена...");
        isRefreshing = true;

        refreshPromise = axios
          .post(`${BASE_URL}/auth/refresh`, {}, { withCredentials: true })
          .then((res) => {
            const newToken = res.data.accessToken;
            console.log("[Interceptor] ✅ Получен новый access token");
            store.dispatch(setAccessToken(newToken));
            return newToken;
          })
          .catch((err) => {
            console.log("[Interceptor] ❌ Ошибка при refresh token");
            // Очищаем токен при ошибке
            store.dispatch(setAccessToken(null));
            throw err;
          })
          .finally(() => {
            console.log("[Interceptor] ⏹ Refresh завершен");
            isRefreshing = false;
            refreshPromise = null; // Сбрасываем промис
          });
      } else {
        console.log("[Interceptor] ⏳ Refresh уже выполняется, ждём");
      }

      const newToken = await refreshPromise;

      if (!newToken) {
        throw new Error("Не удалось обновить токен");
      }

      console.log(
        "[Interceptor] 🔄 Повторяем запрос с новым токеном:",
        originalRequest.url,
      );
      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      console.log("[Interceptor] 🔴 Ошибка refresh, перенаправляем на логин");
      // Здесь можно редирект на страницу логина
      // window.location.href = '/login';
      return Promise.reject(refreshError);
    }
  },
);
