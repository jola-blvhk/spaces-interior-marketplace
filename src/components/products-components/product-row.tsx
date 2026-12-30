import React from "react";
import ProductBox from "./product-box";
import { Product } from "@/app/utils/allProducts";

interface ProductRowProps {
  title: string;
  products: Product[];
}
const ProductRow: React.FC<ProductRowProps> = ({ title, products }) => {
  return (
    <div>
      <h2 className="text-secondary-green-100  font-medium text-xl mb-1  lg:text-3xl">
        {title}
      </h2>
      <div className=" grid grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 justify-between gap-x-1.5 md:gap-x-7 lg:gap-x-10 gap-y-6 md:gap-y-12 lg:gap-y-14 mt-4 md:mt-10 ">
        {products.map((product) => (
          <ProductBox key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductRow;
