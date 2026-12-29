"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { ROUTES } from "@/app/utils/routes";

interface SearchFormProps {
  placeholder: string;
  className?: string;
}
const SearchForm: React.FC<SearchFormProps> = ({ placeholder, className }) => {
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchValue.trim();
    if (query) router.push(`${ROUTES.Search}?q=${encodeURIComponent(query)}`);
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`rounded-[10px] md:rounded-[15px] items-center gap-2 py-3 px-4 md:px-6 bg-primary-white-100 border border-solid border-[#D9D9D9] box-border ${className}`}
    >
      <input
        placeholder={placeholder}
        aria-label={placeholder}
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        className="focus:outline-none w-full text-primary-black-90 placeholder:text-[#726D6DB2] placeholder:text-xs placeholder:md:text-sm text-sm md:text-base tracking-wider"
      />
      <button type="submit" aria-label="Search">
        <FiSearch className="text-[#737373B2] text-2xl font-bold" />
      </button>
    </form>
  );
};

export default SearchForm;
