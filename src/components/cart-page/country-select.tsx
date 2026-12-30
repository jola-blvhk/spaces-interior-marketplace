"use client";

import React from "react";
import { IoIosArrowDown } from "react-icons/io";
import { useAppDispatch, useAppSelector } from "@/redux";
import { deliveryActions } from "@/redux/delivery-slice";
import { deliveryCountries } from "@/app/utils/delivery";

const CountrySelect = () => {
  const dispatch = useAppDispatch();
  const country = useAppSelector((state) => state.delivery.country);

  return (
    <label className="block text-sm text-primary-black-90 lg:text-base">
      Deliver to
      <span className="relative mt-1.5 block">
        <select
          value={country}
          onChange={(e) => dispatch(deliveryActions.setCountry(e.target.value))}
          className="w-full cursor-pointer appearance-none rounded-[11px] border border-[#D9D9D9] bg-white py-3 pl-4 pr-10 md:rounded-[15px]"
        >
          {deliveryCountries.map(({ group, countries }) => (
            <optgroup key={group} label={group}>
              {countries.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <IoIosArrowDown
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg"
        />
      </span>
    </label>
  );
};

export default CountrySelect;
