import Image from "next/image";
import Link from "next/link";
import React from "react";

interface ProductBoxProps {
  price: string | number;
  name: string;
  desc: string;
  image: string;
  cutout: boolean;
  id: string | number;
  eager?: boolean; // For cards visible as soon as the page opens
}
const ProductBox: React.FC<ProductBoxProps> = ({
  price,
  name,
  desc,
  image,
  cutout,
  id,
  eager,
}) => {
  return (
    <Link href={`/shop/${id}`}>
      <div className="relative w-full text-primary-black-90 font-medium cursor-pointer">
        <div className="relative bg-[#F4F4F2] w-full  h-[200px] md:h-[300px] max-h-[300px] rounded-lg md:rounded-[15px]">
          <Image
            src={image}
            className={`${
              cutout ? "object-contain" : "object-cover"
            } rounded-lg md:rounded-[15px]`}
            alt={name}
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw"
            fill={true}
            loading={eager ? "eager" : "lazy"}
          />
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-1 md:gap-8 lg:gap-12 mt-3 md:mt-4 lg:mt-[18px]">
          <div>
            <h3 className="line-clamp-2 text-sm md:text-base lg:text-lg">
              {name}
            </h3>
            <p className=" line-clamp-1 pt-1 text-[#C6C6C6] text-xs md:text-sm lg:text-base">
              {desc}
            </p>
          </div>
          <h3 className="text-base md:text-xl  lg:text-xl xl:text-2xl">
            ₦{price.toLocaleString()}
          </h3>
        </div>
      </div>
    </Link>
  );
};

export default ProductBox;
