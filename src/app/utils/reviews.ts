import { Review } from "@/app/types/reviewTypes";

export const averageRating = (reviews: Review[]) =>
  reviews.length === 0
    ? 0
    : reviews.reduce((total, { rating }) => total + rating, 0) / reviews.length;

export const reviewCount = (count: number) =>
  `${count} ${count === 1 ? "review" : "reviews"}`;
