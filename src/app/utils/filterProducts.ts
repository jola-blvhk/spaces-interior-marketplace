import { Product } from "./allProducts";

export const productTypes = ["All", "Home", "Office", "Kitchen"];

export interface ProductFilters {
  query: string;
  type: string;
  color: string;
  minPrice: string;
  maxPrice: string;
}

export const emptyFilters: ProductFilters = {
  query: "",
  type: "All",
  color: "",
  minPrice: "",
  maxPrice: "",
};

const typeOf = (product: Product) =>
  ["Office", "Kitchen"].includes(product.category) ? product.category : "Home";

export const filterProducts = (
  products: Product[],
  { query, type, color, minPrice, maxPrice }: ProductFilters
) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return products.filter((product) => {
    const text =
      `${product.name} ${product.kind} ${product.category} ${product.vendor} ${product.desc} ${product.material}`.toLowerCase();

    return (
      words.every((word) => text.includes(word)) &&
      (type === "All" || typeOf(product) === type) &&
      (!color || product.colors.includes(color)) &&
      (minPrice === "" || product.price >= Number(minPrice)) &&
      (maxPrice === "" || product.price <= Number(maxPrice))
    );
  });
};
