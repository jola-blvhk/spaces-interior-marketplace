import { useAppSelector } from "@/redux";
import { Product } from "@/app/utils/allProducts";
import { Rating } from "@/app/utils/filterProducts";
import { getMockReviews } from "@/app/utils/mockReviews";
import { averageRating } from "@/app/utils/reviews";

// Looks up the rating of any product, counting the shopper's own review.
const useRatings = () => {
  const myReviews = useAppSelector((state) => state.reviewsComponent.myReviews);

  return (product: Product): Rating => {
    const reviews = [
      ...myReviews.filter(({ productId }) => productId === product.id),
      ...getMockReviews(product),
    ];
    return { average: averageRating(reviews), count: reviews.length };
  };
};

export default useRatings;
