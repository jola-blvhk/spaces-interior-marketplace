import Link from "next/link";
import React from "react";
import Price from "../currency/price";
import { deliveryZones } from "@/app/utils/delivery";
import { ROUTES } from "@/app/utils/routes";

const linkClass =
  "text-secondary-green-100 underline underline-offset-4 hover:text-primary-black-100";

const { nigeria, europe } = deliveryZones;

export const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: "What is Spaces?",
    answer:
      "Spaces is an online marketplace for furniture, lighting, bedding, kitchen and bathroom pieces and home accessories. Different vendors sell here, so you can furnish a whole room in one place.",
  },
  {
    question: "How much does delivery cost?",
    answer: (
      <>
        In Nigeria, delivery is <Price naira={nigeria.fee} /> per order, and free
        when you spend <Price naira={nigeria.freeFrom ?? 0} /> or more. Delivery
        to Europe is <Price naira={europe.fee} /> per order. Choose your country
        in the cart to see your total.
      </>
    ),
  },
  {
    question: "How long will my order take?",
    answer: `It depends on the piece. Small items usually take 3 to 5 days, and large furniture can take 3 to 4 weeks. Each product page shows its own delivery time. For Europe, allow an extra ${europe.extraTime}.`,
  },
  {
    question: "Do you deliver outside Nigeria?",
    answer:
      "Yes, we deliver to 30 countries in Europe, including the UK, Germany, France and Portugal. Customs may charge import duty and taxes when your order arrives, and these are paid by you.",
  },
  {
    question: "How do I pay?",
    answer:
      "Online checkout is coming soon. We plan to accept Visa, Mastercard and PayPal. Until then, you can fill your cart and it will be saved in your browser.",
  },
  {
    question: "Can I see prices in euros?",
    answer:
      "Yes. Use the ₦ and € buttons at the top of the page, or in the menu on your phone. Euro prices are converted from naira and rounded.",
  },
  {
    question: "How do I know if something will fit?",
    answer:
      "Every product page lists the dimensions. Measure your space first, along with any doors, stairs or lifts the piece has to pass through.",
  },
  {
    question: "Why does the price change when I pick a size?",
    answer:
      "Larger sizes cost more to make. The price you see first is for the smallest size, and it updates when you choose another.",
  },
  {
    question: "How do I save products for later?",
    answer: (
      <>
        Tap the heart on any product. You will find everything you saved in your{" "}
        <Link href={ROUTES.Wishlist} className={linkClass}>
          wishlist
        </Link>
        , on your profile page.
      </>
    ),
  },
  {
    question: "Can you help me design my space?",
    answer:
      "Yes. Choose “Design with us” in the menu to meet our interior design studio, see past projects and get in touch.",
  },
  {
    question: "Can I sell on Spaces?",
    answer: (
      <>
        We would love to hear from you. Visit our{" "}
        <a href="https://vendor-spaces.vercel.app" className={linkClass}>
          vendor site
        </a>{" "}
        to find out more.
      </>
    ),
  },
];
