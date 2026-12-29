import { StaticImageData } from "next/image";
import React from "react";
import ProductListing from "../products-components/product-listing";
import { allProducts } from "@/app/utils/allProducts";

interface VendorsCategoriesPageProps {
  title: string;
  vendorSrcLogo?: StaticImageData;
}
const VendorsCategoriesPage = ({
  title,
  vendorSrcLogo,
}: VendorsCategoriesPageProps) => (
  <ProductListing
    title={title}
    products={allProducts.filter((product) => product.vendor === title)}
    vendorLogoSrc={vendorSrcLogo}
    vendor
  />
);

export default VendorsCategoriesPage;
