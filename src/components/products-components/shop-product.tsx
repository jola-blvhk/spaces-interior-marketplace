import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import TitleHeading from "./title-heading";
import Dropdown, { Option } from "react-dropdown";
import "react-dropdown/style.css";
import Image from "next/image";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import "./styles.css";
import StarRating from "../StarRating";
import Button from "../button";
import ColorChoice from "./color-choice";
import ProductRow from "./product-row";
import RecentlyViewed from "./recently-viewed";
import StickyCartBar from "./sticky-cart-bar";
import { useAppDispatch, useAppSelector } from "@/redux";
import { reviewsComponentActions } from "@/redux/reviews-slice";
import ReviewContainer from "../reviews";
import Price from "../currency/price";
import WishlistButton from "../wishlist/wishlist-button";
import { averageRating, reviewCount } from "@/app/utils/reviews";
import { Counter } from "../counter";
import useReviews from "@/hooks/useReviews";
import { deliveryZones, zoneFor } from "@/app/utils/delivery";
import useAddToCart from "@/hooks/useAddToCart";
import { priceFor, Product } from "@/app/utils/allProducts";

interface ShopProductProps {
  product: Product;
  isTopProduct: boolean;
  similarProducts: Product[];
}
const ShopProduct: React.FC<ShopProductProps> = ({
  product,
  isTopProduct,
  similarProducts,
}) => {
  const { id, name: title, sizes, colors } = product;
  // A filtered list opens the product in the size and colour picked there.
  const searchParams = useSearchParams();
  const linkedColor = searchParams.get("colour") ?? "";
  const linkedSize = searchParams.get("size") ?? "";
  // Otherwise start on the colour in the photo, which is the first one.
  const [colorName, setColorName] = useState(
    colors.includes(linkedColor) ? linkedColor : colors[0]
  );
  const [selectedOption, setSelectedOption] = useState(
    sizes.includes(linkedSize) ? linkedSize : sizes[0]
  );
  const currentPrice = priceFor(product, selectedOption);
  const [quantity, setQuantity] = useState(1);

  const dispatch = useAppDispatch();
  const country = useAppSelector((state) => state.delivery.country);
  const { extraTime } = deliveryZones[zoneFor(country)];
  const handleSelect = (option: Option) => {
    setSelectedOption(String(option.value));
  };

  const mainButton = useRef<HTMLDivElement>(null);

  const reviewsComponentState = useAppSelector(
    (state) => state.reviewsComponent.reviewsComponentState
  );

  const { addToCart: add } = useAddToCart(product);
  const addToCart = () => add(selectedOption, colorName, quantity);
  const { reviews, myReviews } = useReviews([product]);
  const setReviewsOpen = useCallback(
    (isOpen: boolean) => {
      dispatch(reviewsComponentActions.setReviewsComponentState(isOpen));
    },
    [dispatch]
  );
  const closeReviews = useCallback(
    () => setReviewsOpen(false),
    [setReviewsOpen]
  );
  // Leaving the page should not reopen the panel on the next product.
  useEffect(() => closeReviews, [closeReviews]);

  return (
    <div className="relative">
      <div className="w-full bg-white">
        <div className="padding-section">
          <div className="max-width-section ">
            <TitleHeading
              title={title}
              description={`${product.category} by ${product.vendor}`}
              showBackButton={true}
            />

            <div className="grid lg:grid-cols-2 gap-10 py-7 md:py-16 lg:py-24 border-b border-secondary-green-100/50 text-primary-black-90">
              <div>
                <div className="relative bg-[#F4F4F2] w-full  h-[300px] md:h-[500px] rounded-[8.18px] md:rounded-[15px]">
                  <Image
                    src={product.image}
                    className="object-contain rounded-lg md:rounded-[15px]"
                    alt={`${title}`}
                    fill={true}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    loading="eager"
                  />

                  {isTopProduct && (
                    <div className="absolute py-1 md:py-2  px-4 md:px-8 bg-[#D9D9D9] bottom-8 rounded-r-[5px] text-sm   md:text-base lg:text-lg  font-medium">
                      Selling fast
                    </div>
                  )}
                  <WishlistButton
                    product={product}
                    className="absolute right-2 top-2 text-lg md:text-xl xl:hidden"
                  />
                </div>
              </div>

              <div className="grid gap-y-3 justify-between">
                <div className="flex justify-between items-center">
                  <h1 className="text-primary-black-90  font-semibold text-xl mb-1 max-w-[50%] lg:text-3xl tracking-wide">
                    {title}
                  </h1>
                  <div className="flex xl:hidden gap-x-2 md:gap-x-5 text-lg  xl:text-3xl items-center">
                    <h2 className="font-semibold ">
                      <Price naira={currentPrice} />
                    </h2>
                  </div>
                  <div className="hidden xl:block">
                    <WishlistButton
                      product={product}
                      className="-mr-2 text-3xl"
                    />
                  </div>
                </div>
                <p className="text-primary-black-90 text-sm leading-6 lg:text-base mr-6 md:mr-0">
                  {product.desc}
                </p>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[13px] md:text-sm leading-6 lg:text-base">
                  {[
                    ["Material", product.material],
                    ["Dimensions", product.dimensions],
                    [
                      "Delivery",
                      extraTime
                        ? `${product.delivery}, plus ${extraTime} to reach ${country}`
                        : product.delivery,
                    ],
                    ["Sold by", product.vendor],
                  ].map(([label, value]) => (
                    <React.Fragment key={label}>
                      <dt className="font-semibold">{label}</dt>
                      <dd>{value}</dd>
                    </React.Fragment>
                  ))}
                </dl>
                <div className="grid xl:flex justify-between gap-y-5 xl:gap-y-0 ">
                  <ColorChoice
                    product={product}
                    selected={colorName}
                    onSelect={setColorName}
                  />
                  <div>
                    <h2 className="font-semibold  mb-1 md:mb-3  text-[13px] md:text-sm  leading-6 lg:text-base">
                      Size
                    </h2>
                    <div>
                      <Dropdown
                        options={sizes}
                        aria-label="Size"
                        value={selectedOption}
                        onChange={handleSelect}
                        controlClassName="custom-control"
                        placeholderClassName="custom-placeholder"
                        menuClassName="custom-menu"
                        arrowClosed={
                          <IoIosArrowDown className="custom-arrow" />
                        }
                        arrowOpen={<IoIosArrowUp className="custom-arrow" />}
                      />
                    </div>
                  </div>
                </div>

                <div className="hidden xl:flex gap-x-3 md:gap-x-5 text-lg md:text-3xl items-center">
                  <h2 className="font-semibold ">
                    <Price naira={currentPrice} />
                  </h2>
                </div>

                <div className="flex gap-4 md:gap-6 items-center pt-3 lg:pt-0">
                  <StarRating
                    totalStars={5}
                    rating={averageRating(reviews)}
                    sizeOfStars="text-xl md:text-2xl gap-2"
                  />
                  <button
                    type="button"
                    onClick={() => setReviewsOpen(true)}
                    className="underline text-sm md:text-base text-primary-black-90"
                  >
                    {reviews.length > 0
                      ? reviewCount(reviews.length)
                      : "Write a review"}
                  </button>
                </div>

                <div
                  ref={mainButton}
                  className="grid grid-cols-2 w-[300px] md:w-[370px] md:max-w-[400px] items-center gap-2  md:gap-5   pt-3 lg:pt-0"
                >
                  <Button
                    title="Add to cart"
                    backgroundImage
                    onclick={() => {
                      addToCart();
                    }}
                  />

                  <Counter
                    count={quantity}
                    onAdd={() => setQuantity(quantity + 1)}
                    onSubtract={() => setQuantity(quantity - 1)}
                    largeCounter={true}
                  />
                </div>
              </div>
            </div>
            <div className="grid gap-12 py-8 md:gap-16 md:py-10">
              <ProductRow title="More like this" products={similarProducts} />
              <RecentlyViewed currentId={id} />
            </div>
          </div>
        </div>
        <StickyCartBar
          naira={currentPrice}
          detail={[
            colorName,
            ...(sizes.length > 1 ? [selectedOption] : []),
          ].join(", ")}
          onAddToCart={addToCart}
          mainButton={mainButton}
        />
        {reviewsComponentState ? (
          <ReviewContainer
            product={product}
            reviews={reviews}
            myReview={myReviews[0]}
            onClose={closeReviews}
          />
        ) : null}
      </div>
    </div>
  );
};

export default ShopProduct;
