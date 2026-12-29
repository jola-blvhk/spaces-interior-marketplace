"use client";

import React from "react";
import { GoHeartFill } from "react-icons/go";
import { useAppDispatch, useAppSelector } from "@/redux";
import { wishlistActions } from "@/redux/wishlist-slice";
import { Product } from "@/app/utils/allProducts";
import { ROUTES } from "@/app/utils/routes";
import useToast from "@/hooks/useToast";

interface WishlistButtonProps {
  product: Product;
  className?: string;
}
const WishlistButton: React.FC<WishlistButtonProps> = ({
  product,
  className,
}) => {
  const { id, name, image } = product;
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const isSaved = useAppSelector((state) =>
    state.wishlist.productIds.includes(id)
  );

  const handleClick = () => {
    dispatch(
      isSaved
        ? wishlistActions.removeFromWishlist(id)
        : wishlistActions.addToWishlist(id)
    );
    showToast({
      type: "success",
      title: isSaved ? "Removed from wishlist" : "Saved to wishlist",
      message: name,
      image,
      action: isSaved
        ? { label: "Undo", undo: wishlistActions.addToWishlist(id) }
        : { label: "View wishlist", href: ROUTES.Wishlist },
      group: `wishlist-${id}`,
    });
  };

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      aria-label={`Save ${name} to wishlist`}
      onClick={handleClick}
      className={`p-2 ${
        isSaved ? "text-primary-black-100" : "text-[#C6C6C6]"
      } ${className ?? ""}`}
    >
      <GoHeartFill aria-hidden />
    </button>
  );
};

export default WishlistButton;
