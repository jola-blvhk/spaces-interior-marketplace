import { useAppSelector } from "@/redux";
import { Product } from "@/app/utils/allProducts";
import { getMockReviews } from "@/app/utils/mockReviews";

// All reviews for some products, with the shopper's own reviews first.
// Swap getMockReviews for reviews from the database once there is one.
const useReviews = (products: Product[]) => {
  const saved = useAppSelector((state) => state.reviewsComponent.myReviews);
  const myReviews = saved.filter((review) =>
    products.some(({ id }) => id === review.productId)
  );

  return {
    reviews: [...myReviews, ...products.flatMap(getMockReviews)],
    myReviews,
  };
};

export default useReviews;
