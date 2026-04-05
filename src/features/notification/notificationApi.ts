import { axiosBaseQuery } from "../../api/rtkBaseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { NotificationAllResponse } from "./notification.types";
import { getWebSocketClient } from "../../webSocket/Socket";
import type { NotificationWebSoketResponse } from "./notification.types";

export const notificationApi = createApi({
  reducerPath: "notificationApi",
  baseQuery: axiosBaseQuery,
  tagTypes: ["Notification"],
  endpoints: (builder) => ({
    // ====================================================================================== Получение всех уведомлений (PENDING)
    getAllNoReadNotifications: builder.query<NotificationAllResponse[], void>({
      query: () => ({
        url: "/notification/all-no-read",
        method: "GET",
      }),

      // ---------------------------------------------------------- onCacheEntryAdded находится здесь
      async onCacheEntryAdded(
        arg,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved },
      ) {
        await cacheDataLoaded;

        const client = getWebSocketClient();
        if (!client) {
          console.warn("WebSocket не нашел ");
          return;
        }

        // ===================================================================================== Жду STOMP подключения
        if (!client.connected) {
          console.log("Жду подключение от стомп...");

          try {
            await new Promise<void>((resolve, reject) => {
              // -------------------------------------------------- чуть жду
              const timeout = setTimeout(() => {
                reject(new Error("STOMP connection timeout"));
              }, 100000000);

              // -------------------------------------------------- проверяю может подключился
              if (client.connected) {
                clearTimeout(timeout);
                resolve();
                return;
              }

              // -------------------------------------------------- Сохраняю оригинальный onConnect
              const originalOnConnect = client.onConnect;

              // -------------------------------------------------- Новый обработчик
              client.onConnect = (frame) => {
                console.log("✅ стомп подключился  onCacheEntryAdded");

                // -------------------------------------------------- Восстанавливаю оригинальный обработчик
                if (originalOnConnect) {
                  originalOnConnect(frame);
                }

                clearTimeout(timeout);
                resolve();
              };

              // -------------------------------------------------- Проверяю каждые 100 на случай если соединение уже устанавливается
              const interval = setInterval(() => {
                if (client.connected) {
                  clearInterval(interval);
                  clearTimeout(timeout);
                  resolve();
                }
              }, 10000000);
            });
          } catch (error) {
            console.error("ошибка стомп подключения:", error);
            return;
          }
        }

        const subscription = client.subscribe(
          "/user/queue/notification",
          (message) => {
            const data = JSON.parse(
              message.body,
            ) as NotificationWebSoketResponse;

            console.log("Данные веб сокет", data);
            updateCachedData((draft) => {
              if (data.typeWebSocket === "DELETE") {
                const index = draft.findIndex((n) => n.id === data.id); // ------> ищу элемент который хочу удалить
                if (index !== -1) draft.splice(index, 1); // ------> если нашел сразу заменяю эелемент в массиве
              } else if (data.typeWebSocket === "NEW") {
                const existing = draft.some((n) => n.id === data.id); // ------> перед тем как пушить веб сокет проряю нету ли уже уведомления
                if (!existing) {
                  draft.unshift(data); // ------> если нету пушу
                  if (draft.length > 50) draft.pop(); // ------> если дохера убираю старые
                }
              }
            });
          },
        );

        await cacheEntryRemoved;
        subscription.unsubscribe();
      },

      providesTags: ["Notification"],
    }),
  }),
});

export const { useGetAllNoReadNotificationsQuery } = notificationApi;
