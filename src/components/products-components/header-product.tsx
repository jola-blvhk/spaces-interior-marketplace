import { StaticImageData } from "next/image";
import React from "react";
import BackButton from "../back-button";
import ProductFilter from "../filter/product-filter";
import FilterInput from "../filter/filter-input";
import { IoSearch } from "react-icons/io5";
import StarRating from "../StarRating";
import Banner from "./banner";
import TypeFilter from "../filter/type-filter";
import useReviews from "@/hooks/useReviews";
import { allProducts } from "@/app/utils/allProducts";
import { averageRating, reviewCount } from "@/app/utils/reviews";
import { ProductFilters, productTypes } from "@/app/utils/filterProducts";

interface HeaderProductProps {
  title: string | String;
  description: string;
  placeholder: string;
  vendor?: boolean;
  product?: boolean;
  vendorLogoSrc?: StaticImageData;
  filters: ProductFilters;
  categories: string[];
  sizes: string[];
  onFiltersChange: (changes: Partial<ProductFilters>) => void;
}
const HeaderProduct: React.FC<HeaderProductProps> = ({
  title,
  description,
  placeholder,
  vendor,
  vendorLogoSrc,
  product,
  filters,
  categories,
  sizes,
  onFiltersChange,
}) => {
  const { reviews: vendorReviews } = useReviews(
    vendor ? allProducts.filter((product) => product.vendor === title) : []
  );
  const searchProps = {
    placeholder,
    "aria-label": placeholder,
    value: filters.query,
    onValueChange: (query: string) => onFiltersChange({ query }),
  };
  const filterProps = { filters, categories, sizes, onFiltersChange };
  return (
    <div>
      <div className="md:flex justify-between">
        <div className="grid md:flex gap-3 md:gap-6 md:items-center">
          <div className="h-fit my-auto flex gap-3 items-center">
            <div className={`${vendor && "hidden md:block"}`}>
              <BackButton />
            </div>
            {product && (
              <div className="md:hidden">
                <ProductFilter {...filterProps} alignLeft />
              </div>
            )}
            {product && (
              <div className="flex md:hidden rounded-[10px]  w-full  items-center gap-4 py-3 px-4    md:w-fit cursor-pointer bg-primary-white-100 border border-solid border-[##D9D9D9] h-fit md:my-auto  box-border rotate-[0.02deg]">
                <IoSearch className="text-[#737373B2] text-2xl" />
                <FilterInput
                  className="focus:outline-none w-full text-primary-black-90 placeholder:text-[#726D6DB2] placeholder:text-sm placeholder:md:text-sm  text-sm tracking-wider"
                  {...searchProps}
                />
              </div>
            )}
          </div>
          <div>
            <h1 className="text-secondary-green-100  font-medium text-xl mb-1  lg:text-3xl">
              {title}
            </h1>
            <p className="text-primary-black-90 text-sm leading-6 lg:text-base mr-6 md:mr-0">
              {description}
            </p>
          </div>
        </div>
        <div className=" md:flex md:items-center gap-4">
          {vendorReviews.length > 0 && (
            <div className="flex items-center gap-3 pt-1 md:pt-0">
              <StarRating
                totalStars={5}
                rating={averageRating(vendorReviews)}
                sizeOfStars="text-xl md:text-2xl gap-2"
              />
              <p className="whitespace-nowrap text-sm text-primary-black-90">
                {averageRating(vendorReviews).toFixed(1)} from{" "}
                {reviewCount(vendorReviews.length)}
              </p>
            </div>
          )}
          {product && (
            <div className="hidden md:flex items-center gap-4">
              <ProductFilter {...filterProps} />
              <div className=" hidden rounded-[10px] md:rounded-[15px] w-full md:flex md:ml-auto items-center gap-2 py-3 px-4 md:px-6   md:w-fit cursor-pointer bg-primary-white-100 border border-solid border-[##D9D9D9] md:h-fit md:my-auto  box-border rotate-[0.02deg]">
                <IoSearch className="text-[#737373B2] text-3xl" />
                <FilterInput
                  type="text"
                  className="focus:outline-none w-full text-primary-black-90 placeholder:text-[#726D6DB2] placeholder:text-xs placeholder:md:text-sm  text-sm tracking-wider"
                  {...searchProps}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {vendor && (
        <div className="my-5 lg:my-10">
          <Banner imageSrc={vendorLogoSrc} />

          <div className="mt-5  lg:mt-10 md:flex justify-between items-center gap-4 lg:gap-10">
            <div className="grid gap-x-3 items-center  ">
              <div className="h-fit my-auto flex gap-3 items-center ">
                <div className=" md:hidden ">
                  <ProductFilter {...filterProps} alignLeft />
                </div>

                <div className="flex md:hidden rounded-[10px]  w-full  items-center gap-4 py-3 px-4    md:w-fit cursor-pointer bg-primary-white-100 border border-solid border-[##D9D9D9] h-fit md:my-auto  box-border rotate-[0.02deg]">
                  <IoSearch className="text-[#737373B2] text-2xl" />
                  <FilterInput
                    className="focus:outline-none w-full text-primary-black-90 placeholder:text-[#726D6DB2] placeholder:text-sm placeholder:md:text-sm  text-sm tracking-wider"
                    {...searchProps}
                  />
                </div>
              </div>
              <div className="overflow-x-scroll lg:overflow-x-hidden mt-5 md:mt-0">
                <TypeFilter
                  types={productTypes}
                  selectedType={filters.type}
                  onTypeChange={(type) => onFiltersChange({ type, category: "", size: "" })}
                />
              </div>
            </div>
            <div className=" md:flex md:items-center gap-4">
              <div className="hidden md:flex items-center gap-4">
                <ProductFilter {...filterProps} />
                <div className=" hidden rounded-[10px] md:rounded-[15px] w-full md:flex md:ml-auto items-center gap-2 py-3 px-4 md:px-6   md:w-fit cursor-pointer bg-primary-white-100 border border-solid border-[##D9D9D9] md:h-fit md:my-auto  box-border rotate-[0.02deg]">
                  <IoSearch className="text-[#737373B2] text-3xl" />
                  <FilterInput
                    type="text"
                    className="focus:outline-none w-full text-primary-black-90 placeholder:text-[#726D6DB2] placeholder:text-xs placeholder:md:text-sm  text-sm tracking-wider"
                    {...searchProps}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderProduct;
