"use client";

import React from "react";
import { IoMdClose } from "react-icons/io";
import { useAppSelector } from "@/redux";
import { formatMoney } from "@/app/utils/currency";
import { ProductFilters } from "@/app/utils/filterProducts";

interface ActiveFiltersProps {
  filters: ProductFilters;
  onFiltersChange: (changes: Partial<ProductFilters>) => void;
}

// The filters in use, each with a button to take it off.
const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  filters,
  onFiltersChange,
}) => {
  const currency = useAppSelector((state) => state.currency.code);
  const { category, color, size, minRating, minPrice, maxPrice } = filters;
  const money = (amount: string) => formatMoney(Number(amount), currency);

  const chips: { label: string; clear: Partial<ProductFilters> }[] = [
    { label: category, clear: { category: "" } },
    { label: color, clear: { color: "" } },
    { label: size, clear: { size: "" } },
    {
      label: minRating && `${minRating} stars and up`,
      clear: { minRating: "" },
    },
    {
      label: minPrice && `From ${money(minPrice)}`,
      clear: { minPrice: "" },
    },
    {
      label: maxPrice && `Up to ${money(maxPrice)}`,
      clear: { maxPrice: "" },
    },
  ].filter(({ label }) => label);
  if (chips.length === 0) return null;

  return (
    <ul aria-label="Filters in use" className="mt-4 flex flex-wrap gap-2">
      {chips.map(({ label, clear }) => (
        <li key={label}>
          <button
            type="button"
            aria-label={`Remove filter: ${label}`}
            onClick={() => onFiltersChange(clear)}
            className="flex items-center gap-1.5 rounded-full border border-[#D9D9D9] bg-secondary-green-100/10 px-3 py-1.5 text-xs text-primary-black-90 hover:border-secondary-green-100 md:text-sm"
          >
            <span className="inline-block first-letter:uppercase">{label}</span>
            <IoMdClose aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  );
};

export default ActiveFilters;
