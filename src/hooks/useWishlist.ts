import { useAppSelector } from "@/redux";
import { findProduct, Product } from "@/app/utils/allProducts";

// Saved products, leaving out any that are no longer sold.
const useWishlist = () =>
  useAppSelector((state) => state.wishlist.productIds)
    .map(findProduct)
    .filter((product): product is Product => product !== undefined);

export default useWishlist;
