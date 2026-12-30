import { Product, priceFor } from "./allProducts";
import { Currency, fromNaira } from "./currency";

export const productTypes = ["All", "Home", "Office", "Kitchen"];

export const sortOptions = [
  { value: "", label: "Recommended" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

export const ratingOptions = ["4.5", "4", "3"]; // This many stars and up

export interface ProductFilters {
  query: string;
  type: string;
  category: string;
  color: string;
  size: string;
  minRating: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
}

export const emptyFilters: ProductFilters = {
  query: "",
  type: "All",
  category: "",
  color: "",
  size: "",
  minRating: "",
  minPrice: "",
  maxPrice: "",
  sort: "",
};

export interface Rating {
  average: number; // 0 when there are no reviews
  count: number;
}

const typeOf = (product: Product) =>
  ["Office", "Kitchen"].includes(product.category) ? product.category : "Home";

const wordsIn = (query: string) =>
  query.toLowerCase().split(/\s+/).filter(Boolean);

// How well a product matches the search words: 0 is not at all, 3 is best.
const matchScore = (product: Product, words: string[]) => {
  const name = product.name.toLowerCase();
  const group = `${name} ${product.kind} ${product.category}`.toLowerCase();
  const all =
    `${group} ${product.vendor} ${product.desc} ${product.material}`.toLowerCase();

  return [all, group, name].filter((text) =>
    words.every((word) => text.includes(word))
  ).length;
};

// Products matching some words, closest matches first.
export const searchProducts = (products: Product[], query: string) => {
  const words = wordsIn(query);
  if (words.length === 0) return products;

  return products
    .map((product) => ({ product, score: matchScore(product, words) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ product }) => product);
};

export const filterProducts = (
  products: Product[],
  filters: ProductFilters,
  currency: Currency, // The price limits are in this currency
  ratingOf: (product: Product) => Rating
) => {
  const { query, type, category, color, size, minRating, sort } = filters;
  const minPrice = filters.minPrice === "" ? 0 : Number(filters.minPrice);
  const maxPrice =
    filters.maxPrice === "" ? Infinity : Number(filters.maxPrice);

  const results = searchProducts(products, query).filter((product) => {
    const price = fromNaira(priceFor(product, size), currency);

    return (
      (type === "All" || typeOf(product) === type) &&
      (!category || product.category === category) &&
      (!color || product.colors.includes(color)) &&
      (!size || product.sizes.includes(size)) &&
      (!minRating || ratingOf(product).average >= Number(minRating)) &&
      price >= minPrice &&
      price <= maxPrice
    );
  });

  if (sort === "price-low" || sort === "price-high") {
    const direction = sort === "price-low" ? 1 : -1;
    results.sort(
      (a, b) => direction * (priceFor(a, size) - priceFor(b, size))
    );
  }
  if (sort === "rating") {
    results.sort((a, b) => {
      const [first, second] = [ratingOf(a), ratingOf(b)];
      return second.average - first.average || second.count - first.count;
    });
  }
  return results;
};

// Sizes worth filtering by: ones that at least two of the products come in.
export const sizesIn = (products: Product[]) => {
  const counts = new Map<string, number>();
  products
    .flatMap(({ sizes }) => sizes)
    .forEach((size) => counts.set(size, (counts.get(size) ?? 0) + 1));

  return [...counts]
    .filter(([size, count]) => size !== "One size" && count > 1)
    .map(([size]) => size);
};
