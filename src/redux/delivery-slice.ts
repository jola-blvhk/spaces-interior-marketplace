import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { HOME_COUNTRY } from "@/app/utils/delivery";

export interface DeliveryState {
  country: string;
}

const initialState: DeliveryState = { country: HOME_COUNTRY };

const deliverySlice = createSlice({
  name: "delivery",
  initialState,
  reducers: {
    setCountry: (state, action: PayloadAction<string>) => {
      state.country = action.payload;
    },
  },
});

export const deliveryActions = deliverySlice.actions;
export default deliverySlice;
