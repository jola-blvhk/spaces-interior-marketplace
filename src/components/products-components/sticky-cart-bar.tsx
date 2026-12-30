import React, { RefObject, useEffect, useState } from "react";
import { useAppSelector } from "@/redux";
import Button from "../button";
import Price from "../currency/price";

interface StickyCartBarProps {
  naira: number;
  detail: string; // The size and colour being bought
  onAddToCart: () => void;
  mainButton: RefObject<HTMLElement | null>; // Shown while this is off screen
}

// Keeps the price and "Add to cart" within reach on phones and tablets.
const StickyCartBar: React.FC<StickyCartBarProps> = ({
  naira,
  detail,
  onAddToCart,
  mainButton,
}) => {
  const [isMainVisible, setIsMainVisible] = useState(true);
  const isReviewsOpen = useAppSelector(
    (state) => state.reviewsComponent.reviewsComponentState
  );
  const isShowing = !isMainVisible && !isReviewsOpen;

  useEffect(() => {
    if (!mainButton.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsMainVisible(entry.isIntersecting),
      { rootMargin: "-80px 0px 0px" } // The header covers the top of the page
    );
    observer.observe(mainButton.current);
    return () => observer.disconnect();
  }, [mainButton]);

  // Makes room for the bar below the footer and under toasts.
  useEffect(() => {
    if (!isShowing) return;
    document.body.classList.add("has-bottom-bar");
    return () => document.body.classList.remove("has-bottom-bar");
  }, [isShowing]);

  if (!isShowing) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D9D9D9] bg-white px-5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 text-primary-black-90 md:px-12 lg:hidden">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-lg font-semibold">
            <Price naira={naira} />
          </p>
          <p className="truncate text-xs first-letter:uppercase">{detail}</p>
        </div>
        <div className="w-40 shrink-0 md:w-56">
          <Button title="Add to cart" backgroundImage onclick={onAddToCart} />
        </div>
      </div>
    </div>
  );
};

export default StickyCartBar;
