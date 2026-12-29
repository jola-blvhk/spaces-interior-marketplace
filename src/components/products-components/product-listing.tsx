"use client";

import { StaticImageData } from "next/image";
import React, { useState } from "react";
import HeaderProduct from "./header-product";
import ProductBox from "./product-box";
import Button from "../button";
import { Product } from "@/app/utils/allProducts";
import {
  emptyFilters,
  filterProducts,
  ProductFilters,
} from "@/app/utils/filterProducts";

const PAGE_SIZE = 24;

interface ProductListingProps {
  title: string;
  products: Product[];
  vendor?: boolean;
  vendorLogoSrc?: StaticImageData;
  initialQuery?: string;
}
const ProductListing: React.FC<ProductListingProps> = ({
  title,
  products,
  vendor,
  vendorLogoSrc,
  initialQuery = "",
}) => {
  const [filters, setFilters] = useState<ProductFilters>({
    ...emptyFilters,
    query: initialQuery,
  });
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const results = filterProducts(products, filters);
  const visibleResults = results.slice(0, visibleCount);
  const updateFilters = (changes: Partial<ProductFilters>) => {
    setFilters({ ...filters, ...changes });
    setVisibleCount(PAGE_SIZE);
  };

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
          onFiltersChange={updateFilters}
        />
        <p
          className="mt-4 md:mt-8 text-sm text-primary-black-90"
          aria-live="polite"
        >
          {results.length} {results.length === 1 ? "product" : "products"}
        </p>
        {results.length > 0 ? (
          <main className=" grid grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 justify-between gap-x-1.5 md:gap-x-7 lg:gap-x-10 gap-y-6 md:gap-y-12 lg:gap-y-14 mt-4 ">
            {visibleResults.map((product, index) => (
              <ProductBox
                key={product.id}
                id={product.id}
                price={product.price}
                name={product.name}
                desc={product.desc}
                image={product.image}
                cutout={product.cutout}
                eager={index < 4}
              />
            ))}
          </main>
        ) : (
          <div className="py-16 text-center text-primary-black-90">
            <p>No products match your search.</p>
            <button
              type="button"
              className="mt-3 underline text-secondary-green-100"
              onClick={() => updateFilters(emptyFilters)}
            >
              Clear search and filters
            </button>
          </div>
        )}
        {results.length > visibleCount && (
          <div className="m-auto mt-12 w-fit text-center">
            <p className="mb-4 text-sm text-primary-black-90">
              Showing {visibleCount} of {results.length}
            </p>
            <Button
              title="Show more"
              greenBackground
              onclick={() => setVisibleCount(visibleCount + PAGE_SIZE)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListing;
