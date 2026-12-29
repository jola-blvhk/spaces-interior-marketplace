import React from "react";
import ProductListing from "../products-components/product-listing";
import { topProducts } from "@/app/utils/allProducts";

const TopProductsPage = () => (
  <ProductListing title="Top Products" products={topProducts} />
);

export default TopProductsPage;
