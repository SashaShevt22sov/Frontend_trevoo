import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type FlashMessage = {
  message: string;
  type: "successAuth" | "successAddFriends" | "error" | "info";
};

type UiState = {
  flashMessage: FlashMessage | null;
};

const initialState: UiState = {
  flashMessage: null,
};

const panelSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    showFlashMessage: (state, action: PayloadAction<FlashMessage>) => {
      state.flashMessage = action.payload;
    },
    hideFlashMessage: (state) => {
      state.flashMessage = null;
    },
  },
});
export const { showFlashMessage, hideFlashMessage } = panelSlice.actions;
export default panelSlice.reducer;
