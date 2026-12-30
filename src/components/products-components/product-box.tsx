import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoStar } from "react-icons/io5";
import { priceFor, Product } from "@/app/utils/allProducts";
import { averageRating } from "@/app/utils/reviews";
import useReviews from "@/hooks/useReviews";
import Price from "../currency/price";
import QuickAdd from "../quick-add";
import WishlistButton from "../wishlist/wishlist-button";

// A light edge keeps the icons visible on dark photos.
const iconClass =
  "absolute right-1 text-xl drop-shadow-[0_0_2px_rgba(255,255,255,0.9)] md:right-2 md:text-2xl";

interface ProductBoxProps {
  product: Product;
  eager?: boolean; // For cards visible as soon as the page opens
  size?: string; // Show and open this size and colour, when filtering by them
  color?: string;
}
const ProductBox: React.FC<ProductBoxProps> = ({
  product,
  eager,
  size,
  color,
}) => {
  const { id, name, desc, image, cutout } = product;
  const options = new URLSearchParams({
    ...(size && { size }),
    ...(color && { colour: color }),
  }).toString();
  const { reviews } = useReviews([product]);

  return (
    <div className="relative">
      <Link href={`/shop/${id}${options && `?${options}`}`}>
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
              {reviews.length > 0 && (
                <p className="flex items-center gap-1 pt-1 text-xs md:text-sm">
                  <IoStar aria-hidden color="#FBBC04" />
                  <span className="sr-only">Rated</span>
                  {averageRating(reviews).toFixed(1)}
                  <span className="font-normal">
                    ({reviews.length}
                    <span className="sr-only"> reviews</span>)
                  </span>
                </p>
              )}
            </div>
            <h3 className="text-base md:text-xl  lg:text-xl xl:text-2xl">
              <Price naira={priceFor(product, size ?? "")} />
            </h3>
          </div>
        </div>
      </Link>
      <WishlistButton
        product={product}
        className={`${iconClass} top-1 md:top-2`}
      />
      {/* The bottom corner of the photo, which is 200px or 300px tall. */}
      <QuickAdd
        product={product}
        size={size}
        color={color}
        className={`${iconClass} top-[160px] md:top-[252px]`}
      />
    </div>
  );
};

export default ProductBox;
