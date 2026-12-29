"use client";

import React from "react";
import TitleHeading from "../products-components/title-heading";
import CartItem from "./cart-item";
import { useAppDispatch, useAppSelector } from "@/redux";
import { cartActions, CartItem as CartItemData } from "@/redux/cart-slice";
import useToast from "@/hooks/useToast";
import Button from "../button";
import { ROUTES } from "@/app/utils/routes";
import { findProduct } from "@/app/utils/allProducts";
import Image from "next/image";
import Visa from "/public/assets/icons/visa-logo.svg";
import MasterCard from "/public/assets/icons/mastercard-logo.svg";
import Paypal from "/public/assets/icons/paypal-logo.svg";
import EmptyCart from "/public/assets/random/empty-cart.webp";

const Cart = () => {
  const dispatch = useAppDispatch();
  const { showToast, showComingSoon } = useToast();
  const removeItem = (item: CartItemData) => {
    dispatch(cartActions.removeFromCart(item));
    showToast({
      type: "success",
      title: "Removed from cart",
      message: `${item.name}`,
      image: findProduct(item.id)?.image,
      action: { label: "Undo", undo: cartActions.addToCart(item) },
      group: `cart-${item.id}-${item.size}-${item.color}`,
    });
  };
  let total = 0;
  const cartItems = useAppSelector((state) => state.cart.itemsList);

  cartItems?.forEach((item) => {
    total += item.totalPrice;
  });

  return (
    <div className="padding-section ">
      <div className="max-width-section">
        <TitleHeading
          title="Cart"
          description="Your cart items"
          showBackButton={true}
        />
        {cartItems?.length !== 0 ? (
          <div className="grid lg:grid-cols-2 lg:divide-x-2 divide-secondary-green-100/10 pt-7 md:pt-10">
            <div className="space-y-8 md:space-y-11">
              {cartItems &&
                cartItems?.map((item) => (
                  <CartItem
                    key={`${item.id}-${item.size}-${item.color}`}
                    image={findProduct(item.id)?.image ?? item.image}
                    name={item.name}
                    price={item.price}
                    colorOptions={
                      findProduct(item.id)?.colors ?? [
                        item.color,
                      ]
                    }
                    selectedColor={item.color}
                    sizeOptions={findProduct(item.id)?.sizes ?? [item.size]}
                    selectedSize={item.size}
                    onOptionsChange={(changes) =>
                      dispatch(cartActions.changeItemOptions({ item, changes }))
                    }
                    quantity={item.quantity}
                    onQuantityChange={(quantity) =>
                      dispatch(cartActions.setItemQuantity({ ...item, quantity }))
                    }
                    onRemove={() => removeItem(item)}
                  />
                ))}
            </div>
            <div className="lg:pl-14 max-w-[450px] space-y-4">
              <h1 className="text-secondary-green-100  font-medium text-xl   lg:text-3xl">
                Total
              </h1>
              <div className="font-semibold  py-4 space-y-3 md:space-y-4 border-y-2 text-sm lg:text-lg xl:text-xl  text-primary-black-90 border-secondary-green-100/10">
                <div className="flex justify-between items-center">
                  <h4>Sub Total</h4> <p>₦ {total.toLocaleString()}</p>
                </div>
                <div className="flex justify-between items-center">
                  <h4>Delivery</h4> <p>-</p>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  title="Check out"
                  onclick={() => showComingSoon("Checkout is")}
                  backgroundImage
                />
              </div>
              <div className="pt-5 md:pt-7  ">
                <p className="mb-3  text-sm text-center md:text-left lg:text-lg xl:text-xl">
                  We accept:
                </p>
                <div className="flex items-center gap-7  justify-center md:justify-start">
                  <Image src={Visa} alt="visa" />
                  <Image src={MasterCard} alt="mastercard" />
                  <Image src={Paypal} alt="paypal" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid  mt-12 my-16 gap-y-7 items-center justify-center m-auto">
            <Image
              src={EmptyCart}
              width={200}
              height={200}
              alt="empty cart"
              className=" m-auto w-[150px] h-[150px] md:w-[200px] md:h-[200px]"
            />
            <h3 className="text-center text-primary-black-90 text-sm md:text-base max-w-[450px]">
              Your cart is empty. Looks like you have not added
              anything to your cart yet
            </h3>
            <div className="m-auto w-[150px] md:w-[180px]">
              <Button
                title="Shop now "
                greenBackground
                className=""
                href={ROUTES.Categories}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
