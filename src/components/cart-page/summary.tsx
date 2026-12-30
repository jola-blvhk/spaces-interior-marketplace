import React from "react";
import { Currency, formatMoney } from "@/app/utils/currency";
import { deliveryFor } from "@/app/utils/delivery";
import CountrySelect from "./country-select";

interface SummaryProps {
  currency: Currency;
  subtotal: number;
  delivery: ReturnType<typeof deliveryFor>;
  total: number;
}
const Summary: React.FC<SummaryProps> = ({
  currency,
  subtotal,
  delivery,
  total,
}) => {
  const money = (amount: number) => formatMoney(amount, currency);

  return (
    <div className="space-y-4 text-primary-black-90">
      <CountrySelect />
      <dl className="space-y-3 border-y-2 border-secondary-green-100/10 py-4 text-sm md:space-y-4 lg:text-lg">
        <div className="flex items-center justify-between">
          <dt>Sub Total</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Delivery</dt>
          <dd>
            {!delivery.isFree ? (
              money(delivery.fee)
            ) : (
              <>
                <s className="mr-2 text-[#8E8E8E]">{money(delivery.fullFee)}</s>
                <span className="font-medium text-secondary-green-100">
                  Free
                </span>
              </>
            )}
          </dd>
        </div>
        <div className="flex items-center justify-between border-t-2 border-secondary-green-100/10 pt-3 text-base font-semibold md:pt-4 lg:text-xl">
          <dt>Total</dt>
          <dd>{money(total)}</dd>
        </div>
      </dl>

      {delivery.toFree && (
        <div className="rounded-[11px] bg-secondary-green-100/10 p-3 text-xs md:rounded-[15px] md:text-sm">
          <p>
            Add <strong>{money(delivery.toFree.remaining)}</strong> more for free delivery
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-secondary-green-100 transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${delivery.toFree.progress * 100}%` }}
            />
          </div>
        </div>
      )}

      {delivery.extraTime && (
        <p className="rounded-[11px] bg-secondary-green-100/10 p-3 text-xs md:rounded-[15px] md:text-sm">
          Allow an extra {delivery.extraTime} for international delivery. Import
          duty and taxes may be charged when your order arrives.
        </p>
      )}
    </div>
  );
};

export default Summary;
