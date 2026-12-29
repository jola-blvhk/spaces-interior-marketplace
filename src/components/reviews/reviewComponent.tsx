"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MdClose } from "react-icons/md";
import EmptyReview from "/public/assets/random/empty-review.webp";
import { useAppDispatch } from "@/redux";
import { reviewsComponentActions } from "@/redux/reviews-slice";
import { Product } from "@/app/utils/allProducts";
import { averageRating, reviewCount } from "@/app/utils/reviews";
import { Review } from "@/app/types/reviewTypes";
import useToast from "@/hooks/useToast";
import Button from "../button";
import StarRating from "../StarRating";
import ReviewForm from "./review-form";
import ReviewPhoto from "./review-photo";

interface ReviewComponentProps {
  modalClose: () => void;
  product: Product;
  reviews: Review[];
  myReview?: Review;
}

const ReviewComponent: React.FC<ReviewComponentProps> = ({
  modalClose,
  product,
  reviews,
  myReview,
}) => {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const [isWriting, setIsWriting] = useState(false);
  const rating = averageRating(reviews);

  const deleteReview = (review: Review) => {
    dispatch(reviewsComponentActions.deleteReview(review.id));
    showToast({
      type: "success",
      title: "Review deleted",
      message: product.name,
      image: product.image,
      action: {
        label: "Undo",
        undo: reviewsComponentActions.saveReview(review),
      },
      group: `review-${product.id}`,
    });
  };

  return (
    <>
      <header className="flex items-center justify-between gap-4 border-b-[0.3px] border-secondary-green-100/50 pb-4 md:pb-5">
        <div>
          <h2
            id="reviews-title"
            className="text-lg font-medium text-secondary-green-100 md:text-xl"
          >
            {!isWriting
              ? "Reviews"
              : myReview
                ? "Edit your review"
                : "Write a review"}
          </h2>
          <p className="text-sm text-primary-black-90">{product.name}</p>
        </div>
        <button
          type="button"
          autoFocus
          aria-label="Close reviews"
          onClick={modalClose}
          className="rounded-full p-1.5 text-2xl text-primary-black-90 hover:bg-secondary-green-100/10"
        >
          <MdClose aria-hidden />
        </button>
      </header>

      {isWriting ? (
        <ReviewForm
          productId={product.id}
          productName={product.name}
          productImage={product.image}
          review={myReview}
          onDone={() => setIsWriting(false)}
        />
      ) : reviews.length === 0 ? (
        <div className="space-y-5 py-14 text-center text-primary-black-90">
          <Image
            src={EmptyReview}
            alt=""
            className="m-auto h-[100px] w-[100px] object-contain md:h-[120px] md:w-[120px]"
          />
          <div>
            <h3 className="font-medium">No reviews yet</h3>
            <p className="text-sm">Own this? Be the first to share a thought.</p>
          </div>
          <div className="m-auto w-[200px]">
            <Button
              title="Write a review"
              greenBackground
              onclick={() => setIsWriting(true)}
            />
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-[auto_1fr] items-center gap-6 border-b-[0.3px] border-secondary-green-100/50 py-6 text-primary-black-90">
            <div className="grid justify-items-center gap-2">
              <p className="text-4xl font-semibold">{rating.toFixed(1)}</p>
              <StarRating
                totalStars={5}
                rating={rating}
                sizeOfStars="text-base gap-1"
              />
              <p className="text-xs">{reviewCount(reviews.length)}</p>
            </div>
            <ul className="space-y-1.5 text-xs">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = reviews.filter(
                  (review) => review.rating === stars
                ).length;
                return (
                  <li
                    key={stars}
                    aria-label={`${stars} stars: ${reviewCount(count)}`}
                    className="flex items-center gap-2"
                  >
                    <span aria-hidden className="w-2">
                      {stars}
                    </span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#EEEEEE]">
                      <span
                        className="block h-full rounded-full bg-secondary-green-100"
                        style={{ width: `${(count / reviews.length) * 100}%` }}
                      />
                    </span>
                    <span aria-hidden className="w-4 text-right">
                      {count}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {!myReview && (
            <div className="pt-6">
              <Button
                title="Write a review"
                greenBackground
                onclick={() => setIsWriting(true)}
              />
            </div>
          )}

          <ul>
            {reviews.map((review) => (
              <li
                key={review.id}
                className="grid gap-y-2 border-b-[0.3px] border-secondary-green-100/50 py-5 text-primary-black-90"
              >
                <div className="flex items-center justify-between gap-4">
                  <StarRating
                    totalStars={5}
                    rating={review.rating}
                    sizeOfStars="text-sm md:text-base gap-1.5"
                  />
                  <time dateTime={review.date} className="text-xs">
                    {new Date(review.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                </div>
                {review.title && (
                  <h3 className="break-words font-semibold md:text-lg">
                    {review.title}
                  </h3>
                )}
                <p className="whitespace-pre-line break-words text-sm">
                  {review.text}
                </p>
                {review.photo && (
                  <ReviewPhoto src={review.photo} name={review.name} />
                )}
                <div className="flex items-center justify-between gap-4 text-xs">
                  <p className="min-w-0 break-words font-medium">
                    {review.name}
                    {review.id === myReview?.id && (
                      <span className="ml-2 rounded-full bg-secondary-green-100/20 px-2 py-0.5 font-normal">
                        You
                      </span>
                    )}
                  </p>
                  {review.id === myReview?.id && (
                    <div className="flex gap-4 text-sm">
                      <button
                        type="button"
                        onClick={() => setIsWriting(true)}
                        className="underline underline-offset-4 hover:text-secondary-green-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteReview(review)}
                        className="underline underline-offset-4 hover:text-secondary-green-100"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
};

export default ReviewComponent;
