"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { GoHeartFill } from "react-icons/go";
import { useMediaQuery } from "react-responsive";
import TitleHeading from "../products-components/title-heading";
import MyOrders from "./my-orders";
import UserDetails from "./details";
import PaymentMethods from "./payment-methods";
import Wishlist from "./wishlist";
import Cart from "@/assets/icons/cart-2.svg";
import CartGreen from "/public/assets/icons/cart-two-green.svg";
import ProfileGreen from "/public/assets/icons/profile-fill-green.svg";
import ProfileFill from "@/assets/icons/profile-fill.svg";
import Card from "/public/assets/icons/atm-card.svg";
import CardGreen from "/public/assets/icons/atm-card-green.svg";
import QuestionMark from "/public/assets/icons/question-mark.svg";
import { ROUTES } from "@/app/utils/routes";
import useWishlist from "@/hooks/useWishlist";

const icon = (src: string) => (
  <Image className="w-8 h-8 md:w-7 md:h-7" src={src} alt="" />
);

const sections = [
  {
    tab: "orders",
    label: "My Orders",
    icon: icon(Cart),
    activeIcon: icon(CartGreen),
    Content: MyOrders,
  },
  {
    tab: "wishlist",
    label: "Wishlist",
    icon: <GoHeartFill aria-hidden className="w-8 h-8 md:w-7 md:h-7" />,
    activeIcon: <GoHeartFill aria-hidden className="w-8 h-8 md:w-7 md:h-7" />,
    Content: Wishlist,
  },
  {
    tab: "details",
    label: "My Details",
    icon: icon(ProfileFill),
    activeIcon: icon(ProfileGreen),
    Content: UserDetails,
  },
  {
    tab: "payment",
    label: "Payment Methods",
    icon: icon(Card),
    activeIcon: icon(CardGreen),
    Content: PaymentMethods,
  },
];

const rowClass =
  "flex items-center px-3 gap-4 py-6 md:py-7 text-lg md:text-base";

const ProfilePageComponent = () => {
  const router = useRouter();
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const wishlistCount = useWishlist().length;

  // The open section comes from the address, for example /profile?tab=wishlist.
  // Phones start on the menu, larger screens on the first section.
  const tab = useSearchParams().get("tab");
  const section =
    sections.find((section) => section.tab === tab) ??
    (isMobile ? undefined : sections[0]);

  const menu = (
    <div className="h-fit w-full text-primary-black-90 md:w-[60%] md:rounded-[15px] md:border md:border-secondary-green-100/20 md:p-5 md:pb-8 md:shadow-md lg:w-[40%] xl:w-[30%]">
      <div className="grid items-center justify-items-center gap-2 pb-6 md:flex md:gap-x-4">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-secondary-green-100 text-4xl font-medium text-white md:h-16 md:w-16 md:text-2xl">
          <h4>JS</h4>
        </div>
        <h2 className="text-lg md:text-base">
          <span className="text-secondary-green-100 text-2xl font-medium">
            Hi{" "}
          </span>
          Julius Shoyemi
        </h2>
      </div>

      <nav className="divide-y divide-secondary-green-100/20 md:border-t md:border-secondary-green-100/20">
        {sections.map(({ tab, label, icon, activeIcon }) => {
          const isActive = section?.tab === tab;
          return (
            <Link
              key={tab}
              href={`${ROUTES.Profile}?tab=${tab}`}
              scroll={false}
              aria-current={isActive ? "page" : undefined}
              className={`${rowClass} ${
                isActive ? "text-secondary-green-100" : ""
              }`}
            >
              {isActive ? activeIcon : icon}
              <h3>{label}</h3>
              {tab === "wishlist" && wishlistCount > 0 && (
                <span className="ml-auto rounded-full bg-secondary-green-100/20 px-2.5 py-0.5 text-sm text-primary-black-90">
                  {wishlistCount}
                </span>
              )}
            </Link>
          );
        })}
        <Link href={ROUTES.Faqs} className={rowClass}>
          {icon(QuestionMark)}
          <h3>Need help?</h3>
        </Link>
      </nav>
    </div>
  );

  return (
    <div className="padding-section">
      <div className="max-width-section">
        {!(isMobile && section) && (
          <div className="mb-7 md:mb-16">
            <TitleHeading
              showBackButton
              title="Profile"
              description="Your one stop market place for all things furniture, accessories and more"
            />
          </div>
        )}

        <div className="flex w-full gap-7 lg:gap-14">
          {!(isMobile && section) && menu}
          {section && (
            <div className="w-full min-w-0 md:pt-7">
              <section.Content
                handleBack={() => router.push(ROUTES.Profile)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePageComponent;
