import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../../features/auth/authSlice";
import InfoPanelReducer from "./../../shared/ui/infoPanels/slice/InfoPanelSlice";
import UserStatus from "../../features/user/components/userStatus/userStatusSlice";
import privateChatReducer from "./../../features/privateChat/privateChatSlice";
import modalSliceReducer from "../globalSlice/ModalSlice";

import { serverApi } from "../../features/server/serverApi";
import { friendApi } from "../../features/friends/friendsApi";
import { notificationApi } from "../../features/notification/notificationApi";
import { privateChatApi } from "../../features/privateChat/privateChatApi";

export const store = configureStore({
  reducer: {
    auth: authReducer, // ------------- > Авторизация вся
    modalSlice: modalSliceReducer, // ------------- > Модалки
    infoPanel: InfoPanelReducer,
    userStatus: UserStatus,
    privateChat: privateChatReducer,

    [notificationApi.reducerPath]: notificationApi.reducer,
    [serverApi.reducerPath]: serverApi.reducer,
    [friendApi.reducerPath]: friendApi.reducer,
    [privateChatApi.reducerPath]: privateChatApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      serverApi.middleware,
      friendApi.middleware,
      notificationApi.middleware,
      privateChatApi.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
