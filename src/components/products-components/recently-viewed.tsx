import React, { useEffect } from "react";
import ProductRow from "./product-row";
import { useAppDispatch, useAppSelector } from "@/redux";
import { recentlyViewedActions } from "@/redux/recently-viewed-slice";
import { findProduct, Product } from "@/app/utils/allProducts";

// Remembers this product and shows the ones looked at before it.
const RecentlyViewed = ({ currentId }: { currentId: string }) => {
  const dispatch = useAppDispatch();
  const productIds = useAppSelector((state) => state.recentlyViewed.productIds);
  // Wait for the saved list to load, or it would replace this visit.
  const isLoaded = useAppSelector(
    (state) => state.recentlyViewed._persist?.rehydrated
  );

  useEffect(() => {
    if (isLoaded) dispatch(recentlyViewedActions.viewed(currentId));
  }, [dispatch, isLoaded, currentId]);

  const products = productIds
    .filter((id) => id !== currentId)
    .map(findProduct)
    .filter((product): product is Product => product !== undefined)
    .slice(0, 4);
  if (products.length === 0) return null;

  return <ProductRow title="Recently viewed" products={products} />;
};

export default RecentlyViewed;
