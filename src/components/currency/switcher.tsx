"use client";

import React from "react";
import { useAppDispatch, useAppSelector } from "@/redux";
import { currencyActions } from "@/redux/currency-slice";
import { currencies } from "@/app/utils/currency";

const CurrencySwitcher = () => {
  const dispatch = useAppDispatch();
  const current = useAppSelector((state) => state.currency.code);

  return (
    <div
      role="group"
      aria-label="Currency"
      className="flex rounded-[10px] border border-[#D9D9D9] bg-secondary-green-100/10 p-1"
    >
      {currencies.map(({ code, symbol, name }) => (
        <button
          key={code}
          type="button"
          aria-label={`Show prices in ${name}`}
          aria-pressed={current === code}
          title={name}
          onClick={() => dispatch(currencyActions.setCurrency(code))}
          className={`flex h-8 w-9 items-center justify-center rounded-[7px] text-sm font-medium ${
            current === code
              ? "bg-secondary-green-100 text-white"
              : "text-primary-black-90 hover:text-secondary-green-100"
          }`}
        >
          {symbol}
        </button>
      ))}
    </div>
  );
};

export default CurrencySwitcher;
