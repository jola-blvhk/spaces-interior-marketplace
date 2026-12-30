import RootLayout from "@/components/Layout";
import ProductListing from "@/components/products-components/product-listing";
import { allProducts } from "@/app/utils/allProducts";
import { connection } from "next/server";
import React from "react";

const Search = async () => {
  await connection(); // The results depend on the search words in the address

  return (
    <RootLayout>
      <title>Search | Spaces</title>
      <div className="  pt-24 md:pt-32">
        <ProductListing title="Search" products={allProducts} />
      </div>
    </RootLayout>
  );
};

export default Search;
