import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface RecentlyViewedState {
  productIds: string[]; // Newest first
}

const MAX_SAVED = 12;

const initialState: RecentlyViewedState = { productIds: [] };

const recentlyViewedSlice = createSlice({
  name: "recentlyViewed",
  initialState,
  reducers: {
    viewed: (state, action: PayloadAction<string>) => {
      state.productIds = [
        action.payload,
        ...state.productIds.filter((id) => id !== action.payload),
      ].slice(0, MAX_SAVED);
    },
  },
});

export const recentlyViewedActions = recentlyViewedSlice.actions;
export default recentlyViewedSlice;
