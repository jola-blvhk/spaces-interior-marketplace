"use client";

import React, { useEffect, useState } from "react";
import BackButton from "../back-button";
import VendorProductFilter from "../filter/vendor-product";
import { SlideType } from "../slider/vendor-product-slide";
import { IoSearch } from "react-icons/io5";
import Accessories from "/public/assets/products-categories/accessories.webp";
import Office from "/public/assets/products-categories/office.webp";
import Sofas from "/public/assets/products-categories/sofas.webp";
import Kitchen from "/public/assets/products-categories/kitchen.webp";
import Bathroom from "/public/assets/products-categories/bathroom.webp";
import Beddings from "/public/assets/products-categories/beddings.webp";
import Yellowcraft from "/public/assets/vendors-categories/yellowcraft.svg";
import Beveledge from "/public/assets/vendors-categories/beveledge.webp";
import WoodTerritory from "/public/assets/vendors-categories/wood.webp";
import FurnitureSquare from "/public/assets/vendors-categories/furnituresquare.webp";
import Candl from "/public/assets/vendors-categories/candl.webp";
import Empreyer from "/public/assets/vendors-categories/emperyer.webp";
import CategoryBox from "./category-box";

type ProductImages =
  | typeof Accessories
  | typeof Office
  | typeof Sofas
  | typeof Kitchen
  | typeof Bathroom
  | typeof Beddings;
type VendorImages =
  | typeof Yellowcraft
  | typeof Beveledge
  | typeof WoodTerritory
  | typeof FurnitureSquare
  | typeof Candl
  | typeof Empreyer;

type CategoryImage = ProductImages | VendorImages;
export enum CategoryType {
  Product = "products",
  Vendor = "vendors",
}
export interface CategoryImagesProps {
  type: CategoryType;
}
const CategoriesPage = () => {
  const [searchValue, setSearchValue] = useState("");
  const [selectedSection, setSelectedSection] = useState<CategoryType>(
    CategoryType.Product
  );
  const [categories, setCategories] = useState<CategoryImage[]>([]);

  useEffect(() => {
    if (selectedSection === "products") {
      setCategories([
        {
          id: 1,
          title: "Accessories",
          image: Accessories,
          type: "products",
        },
        {
          id: 2,
          title: "Office",
          image: Office,
          type: "products",
        },
        {
          id: 3,
          title: "Sofas",
          image: Sofas,
          type: "products",
        },
        {
          id: 4,
          title: "Kitchen",
          image: Kitchen,
          type: "products",
        },
        {
          id: 5,
          title: "Bathroom",
          image: Bathroom,
          type: "products",
        },
        {
          id: 6,
          title: "Beddings",
          image: Beddings,
          type: "products",
        },
      ]);
    } else if (selectedSection === "vendors") {
      setCategories([
        {
          id: 1,
          title: "Yellowcraft",
          image: Yellowcraft,
          type: "vendors",
        },
        {
          id: 2,
          title: "Beveledge",
          image: Beveledge,
          type: "vendors",
        },
        {
          id: 3,
          title: "Wood Territory",
          image: WoodTerritory,
          type: "vendors",
        },
        {
          id: 4,
          title: "Furniture Square",
          image: FurnitureSquare,
          type: "vendors",
        },
        {
          id: 5,
          title: "Candl",
          image: Candl,
          type: "vendors",
        },
        {
          id: 6,
          title: "Empreyer",
          image: Empreyer,
          type: "vendors",
        },
      ]);
    }
  }, [selectedSection]);

  const handleChange = (e: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setSearchValue(e.target.value);
  };

  const sections = [
    { value: CategoryType.Product, label: "Product" },
    { value: CategoryType.Vendor, label: "Vendor" },
  ];

  const visibleCategories = categories.filter((category) =>
    category.title.toLowerCase().includes(searchValue.trim().toLowerCase())
  );

  const handleSectionClick = (section: CategoryType) => {
    setSearchValue("");
    setSelectedSection(section);
  };

  // Determine the appropriate placeholder text based on the selected filter
  const getPlaceholderText = () => {
    if (selectedSection === CategoryType.Product) {
      return "Search categories";
    } else {
      return "Search vendors";
    }
  };

  return (
    <div>
      <div className="padding-section">
        <div className=" gap-4 space-y-5 md:space-y-0 md:flex lg:grid grid-cols-3 md:justify-between max-width-section items-center">
          <div className="h-fit my-auto flex gap-3 items-center">
            <BackButton />
            <div className="flex md:hidden rounded-[10px]  w-full  items-center gap-4 py-3 px-4    md:w-fit cursor-pointer bg-primary-white-100 border border-solid border-[##D9D9D9] h-fit md:my-auto  box-border rotate-[0.02deg]">
              <IoSearch className="text-[#737373B2] text-2xl" />
              <input
                placeholder={getPlaceholderText()}
                value={searchValue}
                className="focus:outline-none w-full text-primary-black-90 placeholder:text-[#726D6DB2] placeholder:text-sm placeholder:md:text-sm  text-sm tracking-wider"
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="w-full md:w-full lg:w-[90%] md:m-auto order-3 md:order-none">
            <VendorProductFilter
              selectedSection={selectedSection}
              onSectionClick={handleSectionClick}
              sections={sections}
            />
          </div>

          <div className=" hidden rounded-[10px] md:rounded-[15px] w-full md:flex md:ml-auto items-center gap-2 py-3 px-4 md:px-6   md:w-fit cursor-pointer bg-primary-white-100 border border-solid border-[##D9D9D9] md:h-fit md:my-auto  box-border rotate-[0.02deg]">
            <IoSearch className="text-[#737373B2] text-3xl" />
            <input
              placeholder={getPlaceholderText()}
              value={searchValue}
              className="focus:outline-none w-full text-primary-black-90 placeholder:text-[#726D6DB2] placeholder:text-xs placeholder:md:text-sm  text-sm tracking-wider"
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 pt-10 md:pt-12">
        {visibleCategories.map((category) => (
          <CategoryBox
            key={category.title}
            image={category.image}
            title={category.title}
            type={category.type}
          />
        ))}
      </div>
      {categories.length > 0 && visibleCategories.length === 0 && (
        <p className="py-16 text-center text-primary-black-90">
          Nothing matches &quot;{searchValue}&quot;.
        </p>
      )}
    </div>
  );
};

export default CategoriesPage;
