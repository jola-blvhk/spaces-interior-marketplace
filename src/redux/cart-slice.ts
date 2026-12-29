import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// The same product in another size or colour is a separate line in the cart.
// Names, photos and prices come from the catalogue, so they are never out of date.
export interface CartLine {
  id: string;
  size: string;
  color: string;
}
export interface CartItem extends CartLine {
  quantity: number;
}

export interface CartState {
  itemsList: CartItem[];
}

const initialState: CartState = { itemsList: [] };

const isSameLine = (a: CartLine, b: CartLine) =>
  a.id === b.id && a.size === b.size && a.color === b.color;

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      const { id, size, color, quantity } = action.payload;
      const existingItem = state.itemsList.find((item) =>
        isSameLine(item, action.payload)
      );

      if (existingItem) existingItem.quantity += quantity;
      else state.itemsList.push({ id, size, color, quantity });
    },
    setItemQuantity(state, action: PayloadAction<CartItem>) {
      const existingItem = state.itemsList.find((item) =>
        isSameLine(item, action.payload)
      );
      if (existingItem && action.payload.quantity >= 1) {
        existingItem.quantity = action.payload.quantity;
      }
    },
    changeItemOptions(
      state,
      action: PayloadAction<{
        item: CartLine;
        changes: { size?: string; color?: string };
      }>
    ) {
      const { item, changes } = action.payload;
      const existingItem = state.itemsList.find((line) =>
        isSameLine(line, item)
      );
      if (!existingItem) return;

      const updated = { ...existingItem, ...changes };
      const duplicate = state.itemsList.find(
        (line) => line !== existingItem && isSameLine(line, updated)
      );

      if (duplicate) {
        // That size and colour is already in the cart, so combine the two.
        duplicate.quantity += existingItem.quantity;
        state.itemsList = state.itemsList.filter(
          (line) => line !== existingItem
        );
      } else {
        Object.assign(existingItem, changes);
      }
    },
    removeFromCart(state, action: PayloadAction<CartLine>) {
      state.itemsList = state.itemsList.filter(
        (item) => !isSameLine(item, action.payload)
      );
    },
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice;
