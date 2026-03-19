import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  chatExpanded: false,
};

const chatLayoutSlice = createSlice({
  name: "chatLayout",
  initialState,
  reducers: {
    expandChat: (state) => {
      state.chatExpanded = true; // РАсширяю чат
    },
    collapseChat: (state) => {
      state.chatExpanded = false; // Свернуть чат
    },
    toggleChat: (state) => {
      state.chatExpanded = !state.chatExpanded;
    },
  },
});

export const { expandChat, collapseChat, toggleChat } = chatLayoutSlice.actions;

export default chatLayoutSlice.reducer;
