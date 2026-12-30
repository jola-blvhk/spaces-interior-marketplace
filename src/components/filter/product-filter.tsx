"use client";

import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa6";
import { useAppSelector } from "@/redux";
import { productColors } from "@/app/utils/allProducts";
import {
  emptyFilters,
  ProductFilters,
  ratingOptions,
} from "@/app/utils/filterProducts";
import FilterInput from "./filter-input";

interface ProductFilterProps {
  filters: ProductFilters;
  onFiltersChange: (changes: Partial<ProductFilters>) => void;
  categories: string[]; // Leave empty to hide a choice that has no use here
  sizes: string[];
  alignLeft?: boolean;
}
const ProductFilter: React.FC<ProductFilterProps> = ({
  filters,
  onFiltersChange,
  categories,
  sizes,
  alignLeft,
}) => {
  const currency = useAppSelector((state) => state.currency.code);
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const isActive = Boolean(
    filters.category ||
      filters.color ||
      filters.size ||
      filters.minRating ||
      filters.minPrice ||
      filters.maxPrice
  );

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsideClick = (e: MouseEvent) => {
      if (!container.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const priceInput = (label: string, key: "minPrice" | "maxPrice") => (
    <label className="w-full text-xs text-primary-black-90">
      {label}
      <FilterInput
        type="number"
        min={0}
        value={filters[key]}
        onValueChange={(value) => onFiltersChange({ [key]: value })}
        className="mt-1 w-full rounded-[8.72px] border border-[#D9D9D9] px-3 py-2 text-sm"
      />
    </label>
  );

  const choice = (
    label: string,
    value: string,
    options: { value: string; label: string }[],
    onChange: (value: string) => void
  ) => (
    <label className="block text-sm font-medium">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-[8.72px] border border-[#D9D9D9] bg-white px-3 py-2 text-sm font-normal"
      >
        <option value="">Any</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
  const plain = (values: string[]) =>
    values.map((value) => ({ value, label: value }));

  return (
    <div className="relative" ref={container}>
      <button
        type="button"
        aria-label="Filter products"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={`block border border-[#D9D9D9] rounded-[10px] cursor-pointer md:rounded-[15px] w-fit p-4 hover:bg-secondary-green-100/60 hover:text-white ${
          isActive
            ? "bg-secondary-green-100 text-white"
            : "bg-secondary-green-100/10 text-secondary-green-100"
        }`}
      >
        <FaFilter className="lg:text-lg " />
      </button>

      {isOpen && (
        <div
          className={`absolute top-full z-50 mt-2 max-h-[65dvh] w-64 space-y-4 overflow-y-auto overscroll-contain rounded-[15px] border border-[#D9D9D9] bg-white p-4 shadow-md ${
            alignLeft ? "left-0" : "right-0"
          }`}
        >
          {categories.length > 0 &&
            choice(
              "Category",
              filters.category,
              plain(categories),
              // Sizes and types belong to a category, so start those again.
              (category) =>
                onFiltersChange({ category, size: "", type: "All" })
            )}
          <div>
            <h3 className="mb-2 text-sm font-medium">Colour</h3>
            <div className="flex flex-wrap gap-3">
              {productColors.map(({ name, color }) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  aria-pressed={filters.color === name}
                  onClick={() =>
                    onFiltersChange({
                      color: filters.color === name ? "" : name,
                    })
                  }
                  className={`h-8 w-8 rounded-full border border-[#D9D9D9] ${
                    filters.color === name ? "ring-2 ring-primary-black-90 ring-offset-2" : ""
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-medium">Price ({currency === "EUR" ? "€" : "₦"})</h3>
            <div className="flex gap-3">
              {priceInput("From", "minPrice")}
              {priceInput("To", "maxPrice")}
            </div>
          </div>
          {sizes.length > 0 &&
            choice("Size", filters.size, plain(sizes), (size) =>
              onFiltersChange({ size })
            )}
          {choice(
            "Rating",
            filters.minRating,
            ratingOptions.map((stars) => ({
              value: stars,
              label: `${stars} stars and up`,
            })),
            (minRating) => onFiltersChange({ minRating })
          )}
          <button
            type="button"
            disabled={!isActive}
            onClick={() =>
              onFiltersChange({
                ...emptyFilters,
                query: filters.query,
                type: filters.type,
                sort: filters.sort,
              })
            }
            className="text-sm underline disabled:opacity-40"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductFilter;
