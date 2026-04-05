import type { PrivateChatCreateResponse } from "./privateChat.types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ChatState {
  activeChat: null | PrivateChatCreateResponse;
}

const initialState: ChatState = {
  activeChat: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    openChat: (state, action: PayloadAction<PrivateChatCreateResponse>) => {
      state.activeChat = action.payload;
    },
    closeChat: (state) => {
      state.activeChat = null;
    },
  },
});

export const { openChat, closeChat } = chatSlice.actions;
export default chatSlice.reducer;
