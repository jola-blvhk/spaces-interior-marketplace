"use client";

import React from "react";
import { GoHeart } from "react-icons/go";
import { ROUTES } from "@/app/utils/routes";
import usePagination from "@/hooks/usePagination";
import useWishlist from "@/hooks/useWishlist";
import Button from "../button";
import Pagination from "../pagination";
import ProductBox from "../products-components/product-box";
import SettingsHeader from "./settings-header";

const PAGE_SIZE = 12;

interface WishlistProps {
  handleBack?: () => void;
}

const Wishlist: React.FC<WishlistProps> = ({ handleBack }) => {
  const products = useWishlist();
  const { page, pageCount, pageItems } = usePagination(products, PAGE_SIZE);

  return (
    <div>
      <SettingsHeader
        title="Wishlist"
        description={
          products.length > 0
            ? `${products.length} saved ${
                products.length === 1 ? "product" : "products"
              }`
            : "Products you love, all in one place"
        }
        handleBack={handleBack}
      />
      {products.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:border-t md:border-secondary-green-100/20 md:grid-cols-1 md:gap-x-7 md:gap-y-12 md:pt-8 lg:grid-cols-2 xl:grid-cols-3">
          {pageItems.map((product, index) => (
            <ProductBox key={product.id} product={product} eager={index < 4} />
          ))}
        </div>
      ) : (
        <div className="m-auto grid justify-items-center gap-5 py-16 text-center text-primary-black-90">
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-secondary-green-100/10 text-5xl text-secondary-green-100">
            <GoHeart aria-hidden />
          </span>
          <div>
            <h2 className="font-medium">Nothing saved yet</h2>
            <p className="max-w-[320px] text-sm">
              Tap the heart on any product to keep it here for later.
            </p>
          </div>
          <div className="w-[180px]">
            <Button
              title="Find something"
              greenBackground
              href={ROUTES.Categories}
            />
          </div>
        </div>
      )}
      <Pagination page={page} pageCount={pageCount} />
    </div>
  );
};

export default Wishlist;
