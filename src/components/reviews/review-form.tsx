"use client";

import React, { useState } from "react";
import { nanoid } from "@reduxjs/toolkit";
import { IoStar } from "react-icons/io5";
import { useAppDispatch } from "@/redux";
import { reviewsComponentActions } from "@/redux/reviews-slice";
import { Review } from "@/app/types/reviewTypes";
import useToast from "@/hooks/useToast";
import Button from "../button";
import InputField from "../input/input";

const MIN_TEXT = 10;
const MAX_TEXT = 1000;
const ratingWords = ["Poor", "Fair", "Good", "Very good", "Excellent"];

interface ReviewFormProps {
  productId: string;
  productName: string;
  productImage: string;
  review?: Review; // The review being edited
  onDone: () => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({
  productId,
  productName,
  productImage,
  review,
  onDone,
}) => {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const [rating, setRating] = useState(review?.rating ?? 0);
  const [hovered, setHovered] = useState(0);
  const [name, setName] = useState(review?.name ?? "");
  const [title, setTitle] = useState(review?.title ?? "");
  const [text, setText] = useState(review?.text ?? "");
  const [showErrors, setShowErrors] = useState(false);

  const errors = {
    rating: rating === 0 && "Choose a star rating.",
    name: !name.trim() && "Add your name.",
    text:
      text.trim().length < MIN_TEXT &&
      `Write at least ${MIN_TEXT} characters.`,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (errors.rating || errors.name || errors.text) {
      setShowErrors(true);
      return;
    }
    dispatch(
      reviewsComponentActions.saveReview({
        id: review?.id ?? nanoid(),
        productId,
        name: name.trim(),
        rating,
        title: title.trim(),
        text: text.trim(),
        date: new Date().toISOString(),
      })
    );
    showToast({
      type: "success",
      title: review ? "Review updated" : "Thanks for your review",
      message: productName,
      image: productImage,
      group: `review-${productId}`,
    });
    onDone();
  };

  const errorText = (message: string | false) =>
    showErrors &&
    message && (
      <p role="alert" className="mt-1.5 text-xs text-[#D0321D] md:text-sm">
        {message}
      </p>
    );
  const shownRating = hovered || rating;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 py-6">
      <fieldset>
        <legend className="mb-2 text-sm text-primary-black-90 md:text-base">
          Your rating
        </legend>
        <div className="flex items-center gap-4">
          <div className="flex" onMouseLeave={() => setHovered(0)}>
            {ratingWords.map((word, index) => (
              <label
                key={word}
                onMouseEnter={() => setHovered(index + 1)}
                className="cursor-pointer rounded-md p-1 text-3xl focus-within:ring-2 focus-within:ring-secondary-green-100"
              >
                <input
                  type="radio"
                  name="rating"
                  value={index + 1}
                  checked={rating === index + 1}
                  onChange={() => setRating(index + 1)}
                  aria-label={`${index + 1} out of 5, ${word}`}
                  className="sr-only"
                />
                <IoStar
                  aria-hidden
                  color={index < shownRating ? "#FBBC04" : "#D9D9D9"}
                />
              </label>
            ))}
          </div>
          <span className="text-sm text-primary-black-90">
            {ratingWords[shownRating - 1]}
          </span>
        </div>
        {errorText(errors.rating)}
      </fieldset>

      <div>
        <InputField
          label="Your name"
          aria-label="Your name"
          autoComplete="name"
          maxLength={60}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errorText(errors.name)}
      </div>

      <InputField
        label="Title (optional)"
        aria-label="Title (optional)"
        placeholder="Sum it up in a few words"
        maxLength={80}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div>
        <label
          htmlFor="review-text"
          className="mb-1 block text-sm text-primary-black-90 md:mb-3 md:text-base"
        >
          Your review
        </label>
        <textarea
          id="review-text"
          rows={4}
          maxLength={MAX_TEXT}
          placeholder="How does it look, feel and hold up?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="block w-full resize-none rounded-[11px] border border-[#D9D9D9] bg-white px-3 py-3 text-sm tracking-wide text-primary-black-90 md:rounded-[15px] md:py-4 md:text-base"
        />
        {errorText(errors.text)}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onDone}
          className="rounded-[8.72px] border border-[#D9D9D9] py-3 text-sm hover:bg-secondary-green-100/10 md:rounded-[15px] md:py-4 md:text-base"
        >
          Cancel
        </button>
        <Button title={review ? "Update review" : "Save review"} greenBackground />
      </div>
    </form>
  );
};

export default ReviewForm;
