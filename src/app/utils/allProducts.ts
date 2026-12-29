import catalogue from "./catalogue.json";

export interface Product {
  id: string;
  name: string;
  desc: string;
  price: number; // In naira, for the first size
  category: string;
  vendor: string;
  colors: string[]; // Names from productColors; the photo shows the first one
  sizes: string[];
  sizePrices?: number[]; // One for each size, when they cost different amounts
  material: string;
  dimensions: string;
  delivery: string;
  image: string; // Path inside /public
  cutout: boolean; // Plain background, so show the whole item
  kind: string; // Used to suggest similar products
}

export const productColors = [
  { name: "white", color: "#F7F7F5" },
  { name: "beige", color: "#D9C7A8" },
  { name: "grey", color: "#8E8E8E" },
  { name: "silver", color: "#C4C8CC" },
  { name: "black", color: "#222222" },
  { name: "brown", color: "#8B5E3C" },
  { name: "gold", color: "#C9A24B" },
  { name: "yellow", color: "#E2B93B" },
  { name: "coral", color: "#F0705A" },
  { name: "red", color: "#A92B2B" },
  { name: "pink", color: "#D98BA0" },
  { name: "purple", color: "#6B4A86" },
  { name: "blue", color: "#2F5B8C" },
  { name: "green", color: "#2F5D50" },
];

// MOCK DATA: names, prices and details are made up for the demo. Every page
// reads products from catalogue.json, so replace that file before launch.
export const allProducts: Product[] = catalogue;

export const priceFor = ({ price, sizes, sizePrices }: Product, size: string) =>
  sizePrices?.[sizes.indexOf(size)] ?? price;

export const topProducts = allProducts.slice(0, 10);

export const findProduct = (id: string) =>
  allProducts.find((product) => product.id === id);
