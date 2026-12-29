"use client";

import RootLayout from "@/components/Layout";
import dynamic from "next/dynamic";

import React, { use } from "react";
const ProductsCategoriesPage = dynamic(
  () => import("@/components/categories-page/products-categories-page"),
  {
    ssr: false,
  }
);

const ProductsCategories = ({
  params,
}: {
  params: Promise<{ productsId: string }>;
}) => {
  const { productsId } = use(params);

  return (
    <>
      <title>{`${decodeURIComponent(productsId)} | Spaces`}</title>
      <RootLayout>
        <div className="  pt-24 md:pt-32">
          <ProductsCategoriesPage title={decodeURIComponent(productsId)} />
        </div>
      </RootLayout>
    </>
  );
};

export default ProductsCategories;
