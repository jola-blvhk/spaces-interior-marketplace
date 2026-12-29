"use client";

import { allProducts, findProduct, topProducts } from "@/app/utils/allProducts";
import RootLayout from "@/components/Layout";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";

import React, { use } from "react";
const ShopProductPage = dynamic(
  () => import("@/components/products-components/shop-product"),
  {
    ssr: false,
  }
);

const ShopProduct = ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = use(params);

  const product = findProduct(id);
  if (!product) notFound();

  const similarProducts = allProducts
    .filter(
      (other) =>
        other.category === product.category && other.id !== product.id
    )
    // Closest matches first: another lamp before another vase.
    .sort(
      (a, b) =>
        Number(b.kind === product.kind) - Number(a.kind === product.kind)
    )
    .slice(0, 4);

  return (
    <>
      <title>{`${product.name} | Spaces`}</title>
      <RootLayout>
        <div className="  pt-24 md:pt-32">
          <ShopProductPage
            key={product.id}
            product={product}
            isTopProduct={topProducts.includes(product)}
            similarProducts={similarProducts}
            rating={0}
            numberofReviews={0}
            customerReviews={[]}
          />
        </div>
      </RootLayout>
    </>
  );
};

export default ShopProduct;
