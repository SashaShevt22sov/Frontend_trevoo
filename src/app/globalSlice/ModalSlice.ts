import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ModalType =
  | "createServerModal"
  | "connectServerModal"
  | "exitModal"
  | null;

type ModalState = {
  type: ModalType;
};
const initialState: ModalState = {
  type: null,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<ModalType>) => {
      state.type = action.payload;
    },
    closeModal: (state) => {
      state.type = null;
    },
  },
});

export const { openModal, closeModal } = modalSlice.actions;
export default modalSlice.reducer;
