"use client";

import Image from "next/image";
import React from "react";
import Search from "../../assets/icons/search.svg";
import Cart2 from "../../assets/icons/cart-2.svg";
import CartTwoGreen from "/public/assets/icons/cart-two-green.svg";
import ProfileFillGreen from "/public/assets/icons/profile-fill-green.svg";
import ProfileFill from "../../assets/icons/profile-fill.svg";
import ProfileGreen from "../../assets/icons/profile-green.svg";
import CartGreen from "../../assets/icons/cart-green.svg";
import Hamburger from "../../assets/icons/hamburger.svg";
import { useAppDispatch, useAppSelector } from "@/redux";
import { IoMdClose } from "react-icons/io";
import { uiActions } from "@/redux/ui-slice";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { DESIGN_STUDIO_URL, ROUTES } from "@/app/utils/routes";
import "animate.css";
import "animate.css/animate.min.css";
import SearchForm from "../search-form";
import CurrencySwitcher from "../currency/switcher";
import CountBadge from "./count-badge";
import useCart from "@/hooks/useCart";

const Header = () => {
  const authState = useAppSelector((state) => state.auth.authState);
  const hamburgerState = useAppSelector((state) => state.ui.hamBurgerState);
  const setHamburgerState = uiActions.setHamburgerState;
  const dispatch = useAppDispatch();
  const pathName = usePathname();
  const { count: cartCount } = useCart();

  const isCategoriesPage = pathName.startsWith("/categories");
  const isProfilePage = pathName.startsWith("/profile");
  const isCartPage = pathName.startsWith("/cart");
  return (
    <div className="relative z-[1000000]">
      <div className="fixed w-full bg-white">
        <div className="padding-section py-3  md:pt-6 md:pb-5   ">
          <div className="max-width-section grid grid-cols-3 items-center">
            <div>
              {hamburgerState ? (
                <IoMdClose
                  className="text-2xl text-secondary-green-100 cursor-pointer md:hidden  animate-pulse"
                  onClick={() => {
                    dispatch(setHamburgerState(false));
                  }}
                />
              ) : (
                <Image
                  className=" cursor-pointer md:hidden w-6 h-6  "
                  src={Hamburger}
                  alt="menu"
                  onClick={() => {
                    dispatch(setHamburgerState(true));
                  }}
                />
              )}

              <div className="hidden md:flex items-center gap-6 lg:gap-12 text-primary-black-90">
                <a href={DESIGN_STUDIO_URL} target="_blank" rel="noopener">
                  <h2 className=" cursor-pointer hover:text-secondary-green-100">
                    Design with us
                    <span className="sr-only"> (opens in a new tab)</span>
                  </h2>
                </a>
                <Link href={ROUTES.Categories}>
                  <h2
                    className={` cursor-pointer text-primary-black-90 hover:text-secondary-green-100 ${
                      isCategoriesPage && "text-secondary-green-100 font-medium"
                    }`}
                  >
                    Categories
                  </h2>
                </Link>
              </div>
            </div>
            {/* logo  */}
            <div
              className="text-center m-auto "
              onClick={() => {
                dispatch(setHamburgerState(false));
              }}
            >
              <Link href="/">
                <h2 className=" font-megrim text-3xl  md:text-4xl  font-bold tracking-tight text-secondary-green-100">
                  SPACES
                </h2>
                <p className=" text-[10px] md:text-xs text-primary-black-90">
                  Interior Market Place
                </p>
              </Link>
            </div>

            {/* mobile profile and cart */}
            <div className="grid justify-end md:hidden">
              <div className="flex items-center justify-between gap-3">
                <Link href={ROUTES.Search}>
                  <Image className="w-6 h-6" src={Search} alt="search" />
                </Link>
                <Link href={ROUTES.Profile}>
                  <Image
                    className=" cursor-pointer w-7 h-7 "
                    src={isProfilePage ? ProfileFillGreen : ProfileGreen}
                    alt="profile"
                  />
                </Link>
                <Link
                  href={ROUTES.Cart}
                  aria-label={`Cart, ${cartCount} ${
                    cartCount === 1 ? "item" : "items"
                  }`}
                  className="relative"
                >
                  <Image
                    className=" cursor-pointer shrink-0 w-7 h-7"
                    src={CartGreen}
                    alt=""
                  />
                  <CountBadge count={cartCount} />
                </Link>
              </div>
            </div>

            {/*desktop profile, cart and auth */}
            <div className="hidden md:grid justify-end">
              {authState && (
                <div className="flex  items-center ml-0 gap-4 lg:gap-7 w-fit">
                  <Link href={ROUTES.Search} className="xl:hidden">
                    <Image className="w-7 h-7" src={Search} alt="search" />
                  </Link>
                  <div className="flex items-center gap-4 lg:gap-7">
                    <SearchForm
                      placeholder="Search"
                      className="hidden xl:flex max-w-[260px]"
                    />
                    <CurrencySwitcher />
                    <Link href={ROUTES.Profile}>
                      <Image
                        className=" cursor-pointer shrink-0 w-7 h-7"
                        src={isProfilePage ? ProfileFillGreen : ProfileFill}
                        alt="profile"
                      />
                    </Link>
                  </div>

                  <Link
                  href={ROUTES.Cart}
                  aria-label={`Cart, ${cartCount} ${
                    cartCount === 1 ? "item" : "items"
                  }`}
                  className="relative"
                >
                    <Image
                      className=" cursor-pointer shrink-0 w-7 h-7"
                      src={isCartPage ? CartTwoGreen : Cart2}
                      alt=""
                    />
                    <CountBadge count={cartCount} />
                  </Link>
                </div>
              )}
              {!authState && (
                <div className="flex items-center justify-between gap-10">
                  <Link
                    href={ROUTES.AuthLayout}
                    onClick={() => {
                      dispatch(setHamburgerState(false));
                    }}
                  >
                    <button>Log in</button>
                  </Link>
                  <Link
                    href={ROUTES.AuthLayout}
                    onClick={() => {
                      dispatch(setHamburgerState(false));
                    }}
                  >
                    <button className="border-2 border-primary-primary-black-100-100  bg-black text-primary-white-100 py-[14px] px-[28.5px] w-full text-center md:max-w-fit rounded-[15px] hover:bg-primary-white-100 hover:text-black">
                      Sign Up
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {hamburgerState ? (
          <div className="bg-primary-white-100  top-full  md:hidden overflow-hidden ">
            <ul className=" absolute pb-8 top-full w-full grid justify-center bg-primary-white-100 z-[10000000000] animate__animated animate__slideInDown">
              <a
                href={DESIGN_STUDIO_URL}
                target="_blank"
                rel="noopener"
                onClick={() => {
                  dispatch(setHamburgerState(false));
                }}
              >
                <li className="text-primary-black-100 text-sm hover:text-secondary-green-100 hover:cursor-pointer transition ease-in-out delay-150 text-center  pt-8 pb-3 ">
                  Design with us
                  <span className="sr-only"> (opens in a new tab)</span>
                </li>
              </a>
              <Link
                href={ROUTES.Categories}
                onClick={() => {
                  dispatch(setHamburgerState(false));
                }}
              >
                <li
                  className={`text-primary-black-100 text-sm hover:text-secondary-green-100 hover:cursor-pointer transition ease-in-out delay-150 text-center ${
                    isCategoriesPage
                      ? "text-secondary-green-100 font-medium"
                      : ""
                  }   py-3`}
                >
                  Categories
                </li>
              </Link>
              <li className="flex justify-center py-3">
                <CurrencySwitcher />
              </li>
              <Link
                href={ROUTES.AuthLayout}
                onClick={() => {
                  dispatch(setHamburgerState(false));
                }}
              >
                <li className="text-primary-black-100 text-sm hover:text-secondary-green-100 hover:cursor-pointer transition ease-in-out delay-150  py-3  ">
                  <button className="border border-[#DCDCDC]  bg-primary-white-100 text-black py-[14px]  w-[133px] text-center rounded-[10px] hover:bg-primary-black-100 hover:text-primary-white-100">
                    Log in
                  </button>
                </li>
              </Link>
              <Link
                href={ROUTES.AuthLayout}
                onClick={() => {
                  dispatch(setHamburgerState(false));
                }}
              >
                <li className=" transition ease-in-out delay-150  py-3  ">
                  <button className="border  border-black  bg-primary-black-100 text-primary-white-100 py-[14px]  text-sm w-[133px] text-center  rounded-[10px] hover:bg-primary-white-100 hover:text-primary-black-100">
                    Sign Up
                  </button>
                </li>
              </Link>
            </ul>
            <div
              className="fixed top-[20%] bottom-0 left-0 right-0 z-[1000000000] bg-primary-black-100 opacity-30"
              onClick={() => {
                dispatch(setHamburgerState(false));
              }}
            ></div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Header;
