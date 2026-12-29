import React from "react";
import ProductListing from "../products-components/product-listing";
import { allProducts } from "@/app/utils/allProducts";

const ProductsCategoriesPage = ({ title }: { title: string }) => (
  <ProductListing
    title={title}
    products={allProducts.filter((product) => product.category === title)}
  />
);

export default ProductsCategoriesPage;
