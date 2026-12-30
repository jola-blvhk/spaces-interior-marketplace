"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useId, useRef, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { allProducts } from "@/app/utils/allProducts";
import { searchProducts } from "@/app/utils/filterProducts";
import { ROUTES } from "@/app/utils/routes";
import Price from "../currency/price";

const MAX_SUGGESTIONS = 5;

interface SearchFormProps {
  placeholder: string;
  className?: string;
}
const SearchForm: React.FC<SearchFormProps> = ({ placeholder, className }) => {
  const [searchValue, setSearchValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(-1); // The row picked with the arrow keys
  const container = useRef<HTMLFormElement>(null);
  const listId = useId();
  const router = useRouter();

  const query = searchValue.trim();
  const matches = query ? searchProducts(allProducts, query) : [];
  const suggestions = matches.slice(0, MAX_SUGGESTIONS);
  // The row after the products opens the full results.
  const rowCount = suggestions.length > 0 ? suggestions.length + 1 : 0;
  const isShowing = isOpen && query !== "";

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsideClick = (e: PointerEvent) => {
      if (!container.current?.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isOpen]);

  const open = (row: number) => {
    setIsOpen(false);
    setActive(-1);
    const product = suggestions[row];
    if (product) {
      setSearchValue("");
      router.push(`/shop/${product.id}`);
    } else if (query) {
      router.push(`${ROUTES.Search}?q=${encodeURIComponent(query)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setIsOpen(false);
    if (e.key === "Enter" && isShowing && active >= 0) {
      e.preventDefault();
      open(active);
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (rowCount === 0) return;
    e.preventDefault();
    setIsOpen(true);
    // -1 is the text box itself, before the first row.
    const step = e.key === "ArrowDown" ? 1 : -1;
    const places = rowCount + 1;
    setActive(((active + 1 + step + places) % places) - 1);
  };

  const rowProps = (row: number) => ({
    id: `${listId}-${row}`,
    role: "option",
    "aria-selected": active === row,
    onClick: () => open(row),
  });
  const rowClass = (row: number) =>
    `cursor-pointer rounded-[10px] hover:bg-secondary-green-100/10 ${
      active === row ? "bg-secondary-green-100/10" : ""
    }`;

  return (
    <form
      ref={container}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        open(-1);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
          setIsOpen(false);
        }
      }}
      className={`relative rounded-[10px] md:rounded-[15px] items-center gap-2 py-3 px-4 md:px-6 bg-primary-white-100 border border-solid border-[#D9D9D9] box-border ${className}`}
    >
      <input
        role="combobox"
        aria-expanded={isShowing}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          isShowing && active >= 0 ? `${listId}-${active}` : undefined
        }
        autoComplete="off"
        placeholder={placeholder}
        aria-label={placeholder}
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.target.value);
          setActive(-1);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        className="focus:outline-none w-full text-primary-black-90 placeholder:text-[#726D6DB2] placeholder:text-xs placeholder:md:text-sm text-sm md:text-base tracking-wider"
      />
      <button type="submit" aria-label="Search">
        <FiSearch className="text-[#737373B2] text-2xl font-bold" />
      </button>

      {isShowing && (
        <div className="absolute right-0 top-full z-50 mt-2 w-full min-w-[320px] rounded-[15px] border border-[#D9D9D9] bg-white p-2 text-left text-primary-black-90 shadow-md">
          {suggestions.length === 0 && (
            <p role="status" className="px-3 py-3 text-sm">
              No products match “{query}”.
            </p>
          )}
          <ul id={listId} role="listbox" aria-label="Suggested products">
            {suggestions.map((product, row) => (
              <li
                key={product.id}
                {...rowProps(row)}
                className={`flex items-center gap-3 p-2 ${rowClass(row)}`}
              >
                <Image
                  src={product.image}
                  alt=""
                  width={48}
                  height={48}
                  className={`h-12 w-12 shrink-0 rounded-[8px] bg-[#F4F4F2] ${
                    product.cutout ? "object-contain" : "object-cover"
                  }`}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">
                    {product.name}
                  </span>
                  <span className="block text-xs">{product.category}</span>
                </span>
                <span className="shrink-0 text-sm font-medium">
                  <Price naira={product.price} />
                </span>
              </li>
            ))}
            {suggestions.length > 0 && (
              <li
                {...rowProps(suggestions.length)}
                className={`px-3 py-2.5 text-center text-sm font-medium text-secondary-green-100 ${rowClass(
                  suggestions.length
                )}`}
              >
                {matches.length === 1
                  ? "See it in search"
                  : `See all ${matches.length} results`}
              </li>
            )}
          </ul>
        </div>
      )}
    </form>
  );
};

export default SearchForm;
