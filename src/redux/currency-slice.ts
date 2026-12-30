import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { Currency } from "@/app/utils/currency";

export interface CurrencyState {
  code: Currency;
}

const initialState: CurrencyState = { code: "NGN" };

const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    setCurrency: (state, action: PayloadAction<Currency>) => {
      state.code = action.payload;
    },
  },
});

export const currencyActions = currencySlice.actions;
export default currencySlice;
