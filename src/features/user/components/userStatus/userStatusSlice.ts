import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface OnlineState {
  users: string[];
}

const initialState: OnlineState = {
  users: [],
};

const onlineSlice = createSlice({
  name: "online",
  initialState,
  reducers: {
    setUserOnline(state, action: PayloadAction<string>) {
      if (!state.users.includes(action.payload)) {
        state.users.push(action.payload);
      }
    },
    setUserOffline(state, action: PayloadAction<string>) {
      state.users = state.users.filter((u) => u !== action.payload);
    },
    setAllOnline(state, action: PayloadAction<string[]>) {
      state.users = action.payload;
    },
  },
});

export const { setUserOnline, setUserOffline, setAllOnline } =
  onlineSlice.actions;
export default onlineSlice.reducer;
