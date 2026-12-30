"use client";

import { useAppSelector } from "@/redux";
import { formatMoney, fromNaira } from "@/app/utils/currency";

// A naira amount, shown in the currency the shopper picked.
const Price = ({ naira }: { naira: number }) => {
  const currency = useAppSelector((state) => state.currency.code);
  return <>{formatMoney(fromNaira(naira, currency), currency)}</>;
};

export default Price;
