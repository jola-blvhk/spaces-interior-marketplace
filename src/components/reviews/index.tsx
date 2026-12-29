"use client";

import React, { useEffect } from "react";
import "animate.css/animate.min.css";
import ReviewComponent from "./reviewComponent";
import { Product } from "@/app/utils/allProducts";
import { Review } from "@/app/types/reviewTypes";

interface ReviewContainerProps {
  product: Product;
  reviews: Review[];
  myReview?: Review;
  onClose: () => void;
}

// A sheet from the bottom on phones and a side panel on larger screens.
const ReviewContainer: React.FC<ReviewContainerProps> = ({
  product,
  reviews,
  myReview,
  onClose,
}) => {
  useEffect(() => {
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden"; // Keep the page behind still

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[1000001] bg-primary-black-100/30"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reviews-title"
        onClick={(e) => e.stopPropagation()}
        className="animate__animated animate__slideInUp animate__faster absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto overscroll-contain rounded-t-2xl bg-white px-6 py-6 md:inset-y-0 md:left-auto md:max-h-none md:w-[440px] md:rounded-none md:py-9"
      >
        <ReviewComponent
          modalClose={onClose}
          product={product}
          reviews={reviews}
          myReview={myReview}
        />
      </div>
    </div>
  );
};

export default ReviewContainer;
