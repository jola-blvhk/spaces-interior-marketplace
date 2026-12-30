"use client";

import { StaticImageData } from "next/image";
import React from "react";
import HeaderProduct from "./header-product";
import ProductBox from "./product-box";
import Pagination from "../pagination";
import ActiveFilters from "../filter/active-filters";
import usePagination from "@/hooks/usePagination";
import useProductFilters from "@/hooks/useProductFilters";
import useRatings from "@/hooks/useRatings";
import { useAppSelector } from "@/redux";
import { Product } from "@/app/utils/allProducts";
import {
  emptyFilters,
  filterProducts,
  sizesIn,
  sortOptions,
} from "@/app/utils/filterProducts";

const PAGE_SIZE = 24;

interface ProductListingProps {
  title: string;
  products: Product[];
  vendor?: boolean;
  vendorLogoSrc?: StaticImageData;
}
const ProductListing: React.FC<ProductListingProps> = ({
  title,
  products,
  vendor,
  vendorLogoSrc,
}) => {
  const { filters, updateFilters } = useProductFilters();
  const ratingOf = useRatings();
  const currency = useAppSelector((state) => state.currency.code);
  const results = filterProducts(products, filters, currency, ratingOf);
  const { page, pageCount, pageItems, first, last } = usePagination(
    results,
    PAGE_SIZE
  );
  const categories = [...new Set(products.map(({ category }) => category))];

  return (
    <div className="padding-section">
      <div className="max-width-section">
        <HeaderProduct
          title={title}
          description="Your one stop market place for all things furniture, accessories and more"
          placeholder="Search Product"
          vendor={vendor}
          product={!vendor}
          vendorLogoSrc={vendorLogoSrc}
          filters={filters}
          categories={categories.length > 1 ? categories : []}
          sizes={sizesIn(
            filters.category
              ? products.filter(({ category }) => category === filters.category)
              : products
          )}
          onFiltersChange={updateFilters}
        />
        <div className="mt-4 flex items-center justify-between gap-3 text-sm text-primary-black-90 md:mt-8">
          <p aria-live="polite">
            {results.length} {results.length === 1 ? "product" : "products"}
            {pageCount > 1 && `, showing ${first} to ${last}`}
          </p>
          <label className="flex shrink-0 items-center gap-2">
            <span className="sr-only md:not-sr-only">Sort by</span>
            <select
              value={filters.sort}
              onChange={(e) => updateFilters({ sort: e.target.value })}
              className="rounded-[10px] border border-[#D9D9D9] bg-white px-2 py-2 md:px-3"
            >
              {sortOptions.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <ActiveFilters filters={filters} onFiltersChange={updateFilters} />
        {results.length > 0 ? (
          <main className=" grid grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 justify-between gap-x-1.5 md:gap-x-7 lg:gap-x-10 gap-y-6 md:gap-y-12 lg:gap-y-14 mt-4 ">
            {pageItems.map((product, index) => (
              <ProductBox
                key={product.id}
                product={product}
                eager={index < 4}
                size={filters.size}
                color={filters.color}
              />
            ))}
          </main>
        ) : (
          <div className="py-16 text-center text-primary-black-90">
            <p>No products match your search.</p>
            <button
              type="button"
              className="mt-3 underline text-secondary-green-100"
              onClick={() => updateFilters({ ...emptyFilters, sort: filters.sort })}
            >
              Clear search and filters
            </button>
          </div>
        )}
        <Pagination page={page} pageCount={pageCount} />
      </div>
    </div>
  );
};

export default ProductListing;
