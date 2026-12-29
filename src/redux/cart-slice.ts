import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { StaticImageData } from "next/image";

export interface CartItem {
  id: string | String;
  price: number;
  quantity: number;
  totalPrice: number;
  name: string | String;
  size: string;
  color: string;
  image: StaticImageData | string;
}

// The same product in another size or colour is a separate line in the cart.
type CartLine = Pick<CartItem, "id" | "size" | "color">;

const isSameLine = (a: CartLine, b: CartLine) =>
  a.id === b.id && a.size === b.size && a.color === b.color;

const countItems = (items: CartItem[]) =>
  items.reduce((total, item) => total + item.quantity, 0);

export interface CartState {
  itemsList: CartItem[];
  totalQuantity: number;
  showCart: boolean;
  changed: boolean;
}

const initialState: CartState = {
  itemsList: [],
  totalQuantity: 0,
  showCart: false,
  changed: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    replaceData(
      state,
      action: PayloadAction<{ itemsList: CartItem[]; totalQuantity: number }>
    ) {
      state.totalQuantity = action.payload.totalQuantity;
      state.itemsList = action.payload.itemsList;
    },
    addToCart(state, action: PayloadAction<Omit<CartItem, "totalPrice">>) {
      state.changed = true;
      const newItem = action.payload;
      const existingItem = state.itemsList.find((item) =>
        isSameLine(item, newItem)
      );

      if (existingItem) {
        existingItem.quantity += newItem.quantity;
        existingItem.totalPrice = existingItem.price * existingItem.quantity;
      } else {
        state.itemsList.push({
          ...newItem,
          totalPrice: newItem.price * newItem.quantity,
        });
      }
      state.totalQuantity = countItems(state.itemsList);
    },
    setItemQuantity(
      state,
      action: PayloadAction<CartLine & { quantity: number }>
    ) {
      const existingItem = state.itemsList.find((item) =>
        isSameLine(item, action.payload)
      );

      if (existingItem && action.payload.quantity >= 1) {
        state.changed = true;
        existingItem.quantity = action.payload.quantity;
        existingItem.totalPrice = existingItem.price * existingItem.quantity;
        state.totalQuantity = countItems(state.itemsList);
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
      state.changed = true;

      if (duplicate) {
        // That size and colour is already in the cart, so combine the two.
        duplicate.quantity += existingItem.quantity;
        duplicate.totalPrice = duplicate.price * duplicate.quantity;
        state.itemsList = state.itemsList.filter(
          (line) => line !== existingItem
        );
      } else {
        Object.assign(existingItem, changes);
      }
    },
    removeFromCart(state, action: PayloadAction<CartLine>) {
      state.changed = true;
      state.itemsList = state.itemsList.filter(
        (item) => !isSameLine(item, action.payload)
      );
      state.totalQuantity = countItems(state.itemsList);
    },
    setShowCart(state) {
      state.showCart = !state.showCart;
    },
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice;
