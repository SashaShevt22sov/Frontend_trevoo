import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../../features/auth/authSlice";
import InfoPanelReducer from "./../../shared/ui/infoPanels/slice/InfoPanelSlice";
import chatLayoutReducer from "./../../features/server/serverSlice/chatLayoutSlice";
import UserStatus from "../../features/user/components/userStatus/userStatusSlice";
import privateChatReducer from "./../../features/privateChat/privateChatSlice";

import { serverApi } from "../../features/server/api/serverApi";
import { friendApi } from "../../features/friends/friendsApi";
import { notificationApi } from "../../features/notification/notificationApi";
import { privateChatApi } from "../../features/privateChat/privateChatApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    infoPanel: InfoPanelReducer,
    chatLayout: chatLayoutReducer,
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
