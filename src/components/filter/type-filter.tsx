"use client";

import React from "react";

interface TypeFillerProps {
  types: string[];
  selectedType: string;
  onTypeChange: (type: string) => void;
}
const TypeFilter: React.FC<TypeFillerProps> = ({
  types,
  selectedType,
  onTypeChange,
}) => {
  return (
    <div className="flex gap-2 md:gap-3  justify-between  whitespace-nowrap">
      {types?.map((type) => {
        return (
          <button
            type="button"
            key={type}
            aria-pressed={selectedType === type}
            onClick={() => onTypeChange(type)}
            className={` text-primary-white-100  py-2 px-7 lg:py-3 lg:px-10 text-sm lg:text-base rounded-3xl lg:rounded-[50px] cursor-pointer ${
              selectedType === type
                ? " bg-secondary-green-100"
                : "bg-secondary-green-100/50  hover:bg-secondary-green-100"
            }`}
          >
            {type}
          </button>
        );
      })}
    </div>
  );
};

export default TypeFilter;
