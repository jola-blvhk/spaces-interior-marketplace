"use client";

import RootLayout from "@/components/Layout";
import dynamic from "next/dynamic";
import React from "react";
const CartPage = dynamic(() => import("@/components/cart-page"), {
  ssr: false,
});

const Cart = () => {
  return (
    <>
      <title>Cart | Spaces</title>
      <RootLayout>
        <div className="  pt-24 md:pt-32">
          <CartPage />
        </div>
      </RootLayout>
    </>
  );
};

export default Cart;
