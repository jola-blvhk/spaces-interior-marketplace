import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { Review } from "@/app/types/reviewTypes";

export interface IReviewsComponentState {
  reviewsComponentState: boolean; // Whether the reviews panel is open
  // Reviews written in this browser, at most one per product. Until there is a
  // backend they are saved on this device only and no other shopper sees them.
  myReviews: Review[];
}

const initialState: IReviewsComponentState = {
  reviewsComponentState: false,
  myReviews: [],
};

const reviewsComponentSlice = createSlice({
  name: "reviewsComponent",
  initialState,
  reducers: {
    setReviewsComponentState: (state, action: PayloadAction<boolean>) => {
      state.reviewsComponentState = action.payload;
    },
    saveReview: (state, action: PayloadAction<Review>) => {
      state.myReviews = state.myReviews
        .filter(({ productId }) => productId !== action.payload.productId)
        .concat(action.payload);
    },
    deleteReview: (state, action: PayloadAction<string>) => {
      state.myReviews = state.myReviews.filter(
        ({ id }) => id !== action.payload
      );
    },
  },
});

export const reviewsComponentActions = reviewsComponentSlice.actions;
export default reviewsComponentSlice;
