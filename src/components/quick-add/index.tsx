"use client";

import React, { useState } from "react";
import useAddToCart from "@/hooks/useAddToCart";
import { Product } from "@/app/utils/allProducts";
import CartIcon from "./cart-icon";
import OptionsPicker from "./options-picker";

interface QuickAddProps {
  product: Product;
  size?: string; // Picked already, for example by a filter
  color?: string;
  className?: string;
}

// Adds to the cart from a product card. Asks first when there is a choice.
const QuickAdd: React.FC<QuickAddProps> = ({
  product,
  size = "",
  color = "",
  className,
}) => {
  const { name, sizes, colors } = product;
  const [isPicking, setIsPicking] = useState(false);
  const { addToCart, inCart } = useAddToCart(product);
  const hasChoice = sizes.length > 1 || colors.length > 1;

  return (
    <>
      <button
        type="button"
        aria-label={`${
          hasChoice ? `Choose options for ${name}` : `Add ${name} to cart`
        }${inCart > 0 ? `, ${inCart} in cart` : ""}`}
        aria-haspopup={hasChoice ? "dialog" : undefined}
        onClick={() =>
          hasChoice ? setIsPicking(true) : addToCart(sizes[0], colors[0])
        }
        className={`p-2 ${
          inCart > 0 ? "text-primary-black-100" : "text-[#C6C6C6]"
        } ${className ?? ""}`}
      >
        <CartIcon />
      </button>
      {isPicking && (
        <OptionsPicker
          product={product}
          initialSize={sizes.includes(size) ? size : sizes[0]}
          initialColor={colors.includes(color) ? color : colors[0]}
          onAdd={addToCart}
          onClose={() => setIsPicking(false)}
        />
      )}
    </>
  );
};

export default QuickAdd;
