import React from "react";
import { Product, productColors } from "@/app/utils/allProducts";

interface ColorChoiceProps {
  product: Product;
  selected: string;
  onSelect: (color: string) => void;
}
const ColorChoice: React.FC<ColorChoiceProps> = ({
  product,
  selected,
  onSelect,
}) => {
  const photoColor = product.colors[0];

  return (
    <div>
      <h2 className="font-semibold text-[13px] md:text-sm  mb-3 md:mb-4 leading-6 lg:text-base">
        Colour: <span className="font-normal capitalize">{selected}</span>
      </h2>
      <div className="flex gap-2 md:gap-4">
        {productColors
          .filter(({ name }) => product.colors.includes(name))
          .map(({ name, color }) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              aria-pressed={selected === name}
              onClick={() => onSelect(name)}
              className={`h-7 w-7 rounded-full border-2 bg-white p-[2px] md:h-10 md:w-10 md:border-[3px] md:p-[3px] ${
                selected === name ? "border-primary-black-90" : "border-white"
              }`}
            >
              <span
                className="block h-full w-full rounded-full border border-[#D9D9D9]"
                style={{ backgroundColor: color }}
              />
            </button>
          ))}
      </div>
      {/* Each product has one photo, so say which colour it is. */}
      <p role="status" className="mt-2 max-w-[260px] text-xs md:text-sm">
        {selected !== photoColor &&
          `The photo shows this in ${photoColor}. Yours will be ${selected}.`}
      </p>
    </div>
  );
};

export default ColorChoice;
