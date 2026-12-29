"use client";

import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa6";
import { productColors } from "@/app/utils/allProducts";
import { ProductFilters } from "@/app/utils/filterProducts";

interface ColorPriceFilterProps {
  filters: ProductFilters;
  onFiltersChange: (changes: Partial<ProductFilters>) => void;
  alignLeft?: boolean;
}
const ColorPriceFilter: React.FC<ColorPriceFilterProps> = ({
  filters,
  onFiltersChange,
  alignLeft,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const isActive = Boolean(
    filters.color || filters.minPrice || filters.maxPrice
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
      <input
        type="number"
        min={0}
        value={filters[key]}
        onChange={(e) => onFiltersChange({ [key]: e.target.value })}
        className="mt-1 w-full rounded-[8.72px] border border-[#D9D9D9] px-3 py-2 text-sm"
      />
    </label>
  );

  return (
    <div className="relative" ref={container}>
      <button
        type="button"
        aria-label="Filter by colour and price"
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
          className={`absolute top-full z-50 mt-2 w-64 space-y-4 rounded-[15px] border border-[#D9D9D9] bg-white p-4 shadow-md ${
            alignLeft ? "left-0" : "right-0"
          }`}
        >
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
            <h3 className="mb-2 text-sm font-medium">Price (₦)</h3>
            <div className="flex gap-3">
              {priceInput("From", "minPrice")}
              {priceInput("To", "maxPrice")}
            </div>
          </div>
          <button
            type="button"
            disabled={!isActive}
            onClick={() =>
              onFiltersChange({ color: "", minPrice: "", maxPrice: "" })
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

export default ColorPriceFilter;
