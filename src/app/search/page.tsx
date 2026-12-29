import RootLayout from "@/components/Layout";
import ProductListing from "@/components/products-components/product-listing";
import { allProducts } from "@/app/utils/allProducts";
import React from "react";

const Search = async ({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) => {
  const query = [(await searchParams).q ?? ""].flat()[0];

  return (
    <RootLayout>
      <title>Search | Spaces</title>
      <div className="  pt-24 md:pt-32">
        <ProductListing
          key={query}
          title="Search"
          products={allProducts}
          initialQuery={query}
        />
      </div>
    </RootLayout>
  );
};

export default Search;
