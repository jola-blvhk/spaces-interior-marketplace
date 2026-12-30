"use client";

import Image from "next/image";
import React, { useEffect, useId, useRef, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { priceFor, Product } from "@/app/utils/allProducts";
import Button from "../button";
import Price from "../currency/price";
import ColorChoice from "../products-components/color-choice";

interface OptionsPickerProps {
  product: Product;
  initialSize: string;
  initialColor: string;
  onAdd: (size: string, color: string) => void;
  onClose: () => void;
}

// A sheet from the bottom on phones and a small window on larger screens.
const OptionsPicker: React.FC<OptionsPickerProps> = ({
  product,
  initialSize,
  initialColor,
  onAdd,
  onClose,
}) => {
  const { name, image, cutout, sizes, colors } = product;
  const [size, setSize] = useState(initialSize);
  const [color, setColor] = useState(initialColor);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
    document.body.style.overflow = "hidden"; // Keep the page behind still
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Closing the dialog itself puts focus back on the card's button.
  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-transparent text-primary-black-90 backdrop:bg-primary-black-100/30"
    >
      {/* Fills the screen, so a click outside the window lands here. */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="flex h-full items-end justify-center md:items-center"
      >
        <div className="grid max-h-[85dvh] w-full gap-6 overflow-y-auto overscroll-contain rounded-t-2xl bg-white px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-6 md:w-[440px] md:rounded-[15px]">
          <div className="flex items-center gap-4">
            <Image
              src={image}
              alt=""
              width={80}
              height={80}
              className={`h-20 w-20 shrink-0 rounded-[10px] bg-[#F4F4F2] ${
                cutout ? "object-contain" : "object-cover"
              }`}
            />
            <div className="min-w-0 flex-1">
              <h1 id={titleId} className="font-medium md:text-lg">
                {name}
              </h1>
              <p className="pt-1 text-lg font-semibold" aria-live="polite">
                <Price naira={priceFor(product, size)} />
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="self-start rounded-full p-1.5 text-xl hover:bg-secondary-green-100/10"
            >
              <IoMdClose aria-hidden />
            </button>
          </div>

          {sizes.length > 1 && (
            <div>
              <h2 className="mb-3 text-[13px] font-semibold md:text-sm lg:text-base">
                Size
              </h2>
              <div className="grid gap-2">
                {sizes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={size === option}
                    onClick={() => setSize(option)}
                    className={`flex justify-between gap-4 rounded-[10px] border px-4 py-3 text-left text-sm ${
                      size === option
                        ? "border-secondary-green-100 bg-secondary-green-100/10 font-medium"
                        : "border-[#D9D9D9] hover:border-secondary-green-100"
                    }`}
                  >
                    {option}
                    <span>
                      <Price naira={priceFor(product, option)} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {colors.length > 1 && (
            <ColorChoice product={product} selected={color} onSelect={setColor} />
          )}

          <Button
            title="Add to cart"
            backgroundImage
            onclick={() => {
              onAdd(size, color);
              close();
            }}
          />
        </div>
      </div>
    </dialog>
  );
};

export default OptionsPicker;
