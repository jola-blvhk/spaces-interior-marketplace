import React, { useCallback, useEffect, useState } from "react";
import TitleHeading from "./title-heading";
import Dropdown, { Option } from "react-dropdown";
import "react-dropdown/style.css";
import Image from "next/image";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import "./styles.css";
import StarRating from "../StarRating";
import Button from "../button";
import SimilarProducts from "./similar-products";
import { useAppDispatch, useAppSelector } from "@/redux";
import { reviewsComponentActions } from "@/redux/reviews-slice";
import ReviewContainer from "../reviews";
import WishlistButton from "../wishlist/wishlist-button";
import { averageRating, reviewCount } from "@/app/utils/reviews";
import { Counter } from "../counter";
import { cartActions } from "@/redux/cart-slice";
import useReviews from "@/hooks/useReviews";
import useToast from "@/hooks/useToast";
import { ROUTES } from "@/app/utils/routes";
import { priceFor, Product, productColors } from "@/app/utils/allProducts";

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
  const { id, name: title, sizes } = product;
  const colors = productColors.filter(({ name }) =>
    product.colors.includes(name)
  );
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  // Start on the colour in the photo.
  const [clickedColor, setClickedColor] = useState<number>(
    Math.max(
      colors.findIndex(({ name }) => name === product.colors[0]),
      0
    )
  );
  const [selectedOption, setSelectedOption] = useState(sizes[0]);
  const currentPrice = priceFor(product, selectedOption);
  const [quantity, setQuantity] = useState(1);

  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const handleSelect = (option: Option) => {
    setSelectedOption(String(option.value));
  };

  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 640); // Adjust the width value as needed
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize(); // Set initial value
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleColorClick = (index: number) => {
    setClickedColor(index);
  };

  const reviewsComponentState = useAppSelector(
    (state) => state.reviewsComponent.reviewsComponentState
  );

  const addToCart = () => {
    dispatch(
      cartActions.addToCart({
        id: id,
        quantity,
        size: selectedOption,
        color: colors[clickedColor]?.name || colors[0]?.name,
      })
    );
    showToast({
      type: "success",
      title: "Added to cart",
      message: [
        quantity > 1 ? `${quantity} x ${title}` : title,
        ...(sizes.length > 1 ? [selectedOption] : []),
      ].join(", "),
      image: product.image,
      action: { label: "View cart", href: ROUTES.Cart },
      group: `cart-${id}`,
    });
  };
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
                      ₦ {currentPrice.toLocaleString()}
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
                    ["Delivery", product.delivery],
                    ["Sold by", product.vendor],
                  ].map(([label, value]) => (
                    <React.Fragment key={label}>
                      <dt className="font-semibold">{label}</dt>
                      <dd>{value}</dd>
                    </React.Fragment>
                  ))}
                </dl>
                <div className="grid xl:flex justify-between gap-y-5 xl:gap-y-0 ">
                  <div>
                    <h2 className="font-semibold text-[13px] md:text-sm  mb-3 md:mb-4 leading-6 lg:text-base">
                      Colour:{" "}
                      <span className="font-normal capitalize">
                        {colors[clickedColor].name}
                      </span>
                    </h2>
                    <div className="flex gap-2 md:gap-4">
                      {colors?.map((color, index) => (
                        <div
                          key={index}
                          onClick={() => {
                            handleColorClick(index);
                          }}
                          className={`rounded-full  w-7 h-7 md:w-10 md:h-10 bg-white  p-[2px] md:p-[3px]   z-0`}
                          style={{
                            border: ` 3px solid ${
                              clickedColor === index ? "#454545" : "white"
                            }`,
                            ...(isSmallScreen && {
                              // Add your small screen styles here
                              border: `2px solid ${
                                clickedColor === index ? "#454545" : "white"
                              }`,
                            }),
                          }}
                        >
                          <div
                            className="w-full h-full  m-auto border-3 border-white rounded-full cursor-pointer "
                            style={{
                              backgroundColor: color.color,
                              border: "1px solid #D9D9D9",
                            }}
                          >
                            {" "}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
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
                    ₦ {currentPrice.toLocaleString()}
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

                <div className="grid grid-cols-2 w-[300px] md:w-[370px] md:max-w-[400px] items-center gap-2  md:gap-5   pt-3 lg:pt-0">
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
            <div className="pt-8 md:pt-10">
              <SimilarProducts similarProducts={similarProducts} />
            </div>
          </div>
        </div>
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
