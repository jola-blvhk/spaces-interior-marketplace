"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import Dropdown from "react-dropdown";
import "react-dropdown/style.css";
import { Counter } from "../counter";
import { CartItem as CartItemData } from "@/redux/cart-slice";
import { Product } from "@/app/utils/allProducts";
import { Currency, formatMoney } from "@/app/utils/currency";

interface CartItemProps {
  item: CartItemData;
  product: Product;
  price: number; // For one, in the chosen size
  total: number;
  currency: Currency;
  onQuantityChange: (quantity: number) => void;
  onOptionsChange: (changes: { size?: string; color?: string }) => void;
  onRemove: () => void;
}
const CartItem: React.FC<CartItemProps> = ({
  item,
  product,
  price,
  total,
  currency,
  onQuantityChange,
  onOptionsChange,
  onRemove,
}) => {
  const { name, image, colors, sizes } = product;
  const { quantity } = item;
  const href = `/shop/${product.id}`;

  return (
    <div className="flex items-center text-primary-black-90 text-sm lg:text-base  gap-x-4 md:gap-x-6 ">
      <Link
        href={href}
        aria-hidden
        tabIndex={-1}
        className="relative shrink-0 w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-[11px] md:rounded-[15px]"
      >
        <Image
          src={image}
          className="object-cover rounded-[11px] md:rounded-[15px]"
          alt=""
          fill={true}
          sizes="144px"
          loading="eager"
        />
      </Link>
      <div className="min-w-0 h-full gap-y-3 md:gap-y-4 grid justify-between">
        <h3 className="line-clamp-2 ">
          <Link
            href={href}
            className="hover:text-secondary-green-100 hover:underline underline-offset-4"
          >
            {name}
          </Link>
        </h3>
        <h3 className=" line-clamp-1  font-semibold">
          {formatMoney(total, currency)}
          {quantity > 1 && (
            <span className="ml-2 text-xs font-normal lg:text-sm">
              {formatMoney(price, currency)} each
            </span>
          )}
        </h3>
        <div className="flex flex-wrap gap-2 md:gap-3">
          {colors.length > 0 && (
            <Dropdown
              options={colors}
              value={item.color}
              onChange={(option) =>
                onOptionsChange({ color: String(option.value) })
              }
              aria-label="Colour"
              className="w-fit max-w-fit text-primary-black-90 text-sm lg:text-base"
              controlClassName=" border-none text-primary-black-90 text-sm lg:text-base  flex items-center gap-3 cursor-pointer p-0"
              placeholderClassName="text-primary-black-90 text-sm lg:text-base"
              menuClassName="rounded-[15px] border border-[#D9D9D9] shadow-md"
              arrowClosed={
                <IoIosArrowDown className=" text-lg text-black-primary-90" />
              }
              arrowOpen={
                <IoIosArrowUp className=" text-lg text-primary-black-90" />
              }
            />
          )}

          <div className="flex items-center gap-2">
            {sizes.length > 0 && (
              <Dropdown
                options={sizes}
                value={item.size}
                onChange={(option) =>
                  onOptionsChange({ size: String(option.value) })
                }
                aria-label="Size"
                className="w-fit max-w-fit"
                controlClassName=" border-none text-sm lg:text-base  flex items-center gap-3 cursor-pointer p-0 pl-2 md:pl-3"
                placeholderClassName=" text-primary-black-90 text-sm lg:text-base"
                menuClassName="rounded-[15px] border border-[#D9D9D9] shadow-md"
                arrowClosed={<IoIosArrowDown className=" text-lg" />}
                arrowOpen={<IoIosArrowUp className=" text-lg" />}
              />
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-[120px]">
            <Counter
              count={quantity}
              onAdd={() => onQuantityChange(quantity + 1)}
              onSubtract={() => onQuantityChange(quantity - 1)}
            />
          </div>
          <button
            type="button"
            aria-label={`Remove ${name} from cart`}
            onClick={onRemove}
            className="text-xl md:text-2xl hover:text-secondary-green-100"
          >
            <MdDelete />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
