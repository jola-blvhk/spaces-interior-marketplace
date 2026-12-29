import React from "react";
import { IoStar } from "react-icons/io5";

interface StarRatingProps {
  totalStars: number;
  rating: number;
  sizeOfStars?: string;
}

const StarRating: React.FC<StarRatingProps> = ({
  totalStars,
  rating,
  sizeOfStars,
}) => (
  <div
    role="img"
    aria-label={
      rating > 0
        ? `Rated ${Number(rating.toFixed(1))} out of ${totalStars}`
        : "Not rated yet"
    }
    className={`flex items-center  ${
      sizeOfStars ? sizeOfStars : "text-xl  md:text-2xl lg:text-3xl gap-4"
    } `}
  >
    {[...Array(totalStars)].map((_, index) => (
      <IoStar
        key={index}
        color={index < Math.round(rating) ? "#FBBC04" : "#A7A4A4"}
      />
    ))}
  </div>
);

export default StarRating;
