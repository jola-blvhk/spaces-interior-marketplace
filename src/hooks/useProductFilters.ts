import { useSearchParams } from "next/navigation";
import { useAppSelector } from "@/redux";
import {
  emptyFilters,
  ProductFilters,
  productTypes,
  ratingOptions,
  sortOptions,
} from "@/app/utils/filterProducts";

// What each filter is called in the address, for example ?q=lamp&sort=rating
const names: Record<keyof ProductFilters, string> = {
  query: "q",
  type: "type",
  category: "category",
  color: "colour",
  size: "size",
  minRating: "rating",
  minPrice: "min",
  maxPrice: "max",
  sort: "sort",
};
const keys = Object.keys(names) as (keyof ProductFilters)[];

const isPrice = (value: string) => value !== "" && Number(value) >= 0;

// Filters live in the address, so they survive opening a product and going
// back, and a link to a filtered list can be shared.
const useProductFilters = () => {
  const searchParams = useSearchParams();
  const currency = useAppSelector((state) => state.currency.code);

  const read = (params: URLSearchParams) => {
    const filters = { ...emptyFilters };
    keys.forEach((key) => {
      filters[key] = params.get(names[key]) ?? emptyFilters[key];
    });
    // Ignore anything in the address that is not a real choice.
    if (!productTypes.includes(filters.type)) filters.type = "All";
    if (!ratingOptions.includes(filters.minRating)) filters.minRating = "";
    if (!sortOptions.some(({ value }) => value === filters.sort)) {
      filters.sort = "";
    }
    // Limits typed in naira mean something else in euros, so leave them out.
    const sameCurrency = (params.get("currency") ?? "NGN") === currency;
    if (!sameCurrency || !isPrice(filters.minPrice)) filters.minPrice = "";
    if (!sameCurrency || !isPrice(filters.maxPrice)) filters.maxPrice = "";
    return filters;
  };

  const updateFilters = (changes: Partial<ProductFilters>) => {
    // The address bar is always up to date, even between two quick changes.
    const params = new URLSearchParams(window.location.search);
    const filters = { ...read(params), ...changes };

    keys.forEach((key) => {
      if (filters[key] === emptyFilters[key]) params.delete(names[key]);
      else params.set(names[key], filters[key]);
    });
    if (filters.minPrice || filters.maxPrice) params.set("currency", currency);
    else params.delete("currency");
    params.delete("page"); // New results start from their first page

    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      query ? `?${query}` : window.location.pathname
    );
  };

  return { filters: read(searchParams), updateFilters };
};

export default useProductFilters;
