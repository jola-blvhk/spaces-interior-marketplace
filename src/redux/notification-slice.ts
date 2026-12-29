import { createSlice, nanoid } from "@reduxjs/toolkit";
import type { PayloadAction, UnknownAction } from "@reduxjs/toolkit";

export interface Toast {
  id: string;
  type: "success" | "info" | "error";
  title: string;
  message?: string;
  image?: string; // Shown instead of the icon, for example a product photo
  // A link to follow, or something to do in the store such as undoing a change
  action?: { label: string; href: string } | { label: string; undo: UnknownAction };
  group?: string; // A new toast replaces an older one in the same group
}

const MAX_TOASTS = 3;

const notificationSlice = createSlice({
  name: "notification",
  initialState: { toasts: [] as Toast[] },
  reducers: {
    showToast: {
      prepare: (toast: Omit<Toast, "id">) => ({
        payload: { ...toast, id: nanoid() },
      }),
      reducer(state, action: PayloadAction<Toast>) {
        const { group } = action.payload;
        state.toasts = state.toasts
          .filter((toast) => !group || toast.group !== group)
          .concat(action.payload)
          .slice(-MAX_TOASTS);
      },
    },
    dismissToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter(({ id }) => id !== action.payload);
    },
  },
});

export const notificationActions = notificationSlice.actions;

export default notificationSlice;
