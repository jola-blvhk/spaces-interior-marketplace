import React, { useState } from "react";
import SearchForm from "../search-form";
import VendorProductFilter from "../filter/vendor-product";
import { SlideType, VendorProductSlide } from "../slider/vendor-product-slide";
import Button from "../button";
import { ROUTES } from "@/app/utils/routes";

const FirstSection = () => {
  const [selectedSection, setSelectedSection] = useState<SlideType>(
    SlideType.Product
  );
  const sections = [
    { value: SlideType.Product, label: "Product" },
    { value: SlideType.Vendor, label: "Vendor" },
  ];

  const handleSectionClick = (section: SlideType) => {
    setSelectedSection(section);
  };
  return (
    <div className="padding-section bg-primary-white-100">
      <div className="max-width-section grid gap-5 w-full justify-center">
        <SearchForm
          placeholder="Search for furniture, accessories and more"
          className="flex m-auto w-full max-w-[420px]"
        />

        <div className="text-center ">
          <h1 className="text-secondary-green-100 text-xl md:text-3xl lg:text-4xl font-medium leading-[30px]md:leading-[33px] lg:leading-[55px]">
            Shop for latest furniture and home accessories
            <br /> from your favourite vendors
          </h1>
          <h3 className="pt-3 lg:pt-0 text-sm  leading-5 text-primary-black-90 md:text-base lg:text-lg">
            Your one stop market place for all things furniture, accessories and
            more
          </h3>
        </div>

        <section className="">
          <div className=" m-auto pb-6  pt-3">
            <VendorProductFilter
              selectedSection={selectedSection}
              sections={sections}
              onSectionClick={handleSectionClick}
            />
          </div>
          <VendorProductSlide type={selectedSection} />
          <div className=" w-[200px] md:w-[220px] pt-4  m-auto">
            <Button title="View More" greenBackground href={ROUTES.Categories} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default FirstSection;
