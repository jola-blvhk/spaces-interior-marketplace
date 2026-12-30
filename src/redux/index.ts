import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { useDispatch, TypedUseSelectorHook, useSelector } from "react-redux";
import authSlice from "./auth-slice";
import { persistReducer } from "redux-persist";
import storage from "./storage";
import uiSlice from "./ui-slice";
import notificationSlice from "./notification-slice";
import authPageSlice from "./auth-page-slice";
import reviewsComponentSlice, { IReviewsComponentState } from "./reviews-slice";
import deliverySlice, { DeliveryState } from "./delivery-slice";
import currencySlice, { CurrencyState } from "./currency-slice";
import recentlyViewedSlice, {
  RecentlyViewedState,
} from "./recently-viewed-slice";
import wishlistSlice, { WishlistState } from "./wishlist-slice";
import cartSlice, { CartState } from "./cart-slice";

// configure which key we want to persist
// const authPersistConfig = {
//   key: "auth",
//   storage: storage,
//   whitelist: ["authState"],
// };

const cartPersistConfig = {
  key: "cart-v2", // Change this to empty saved carts when products are replaced
  storage,
  whitelist: ["itemsList"],
};

const rootReducer = combineReducers({
  // auth: persistReducer(authPersistConfig, authSlice.reducer),
  auth: authSlice.reducer,
  reviewsComponent: persistReducer<IReviewsComponentState>(
    { key: "reviews", storage, whitelist: ["myReviews"] },
    reviewsComponentSlice.reducer
  ),
  ui: uiSlice.reducer,
  notification: notificationSlice.reducer,
  authPage: authPageSlice.reducer,
  wishlist: persistReducer<WishlistState>(
    { key: "wishlist", storage },
    wishlistSlice.reducer
  ),
  recentlyViewed: persistReducer<RecentlyViewedState>(
    { key: "recently-viewed", storage },
    recentlyViewedSlice.reducer
  ),
  delivery: persistReducer<DeliveryState>(
    { key: "delivery", storage },
    deliverySlice.reducer
  ),
  currency: persistReducer<CurrencyState>(
    { key: "currency", storage },
    currencySlice.reducer
  ),
  cart: persistReducer<CartState>(cartPersistConfig, cartSlice.reducer),
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
