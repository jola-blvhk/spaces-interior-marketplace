import React from "react";
import {
  DELIVERY_FEE,
  FREE_DELIVERY_FROM,
} from "@/app/utils/delivery";

const naira = (amount: number) => `₦ ${amount.toLocaleString()}`;

interface SummaryProps {
  subtotal: number;
  delivery: number;
  total: number;
}
const Summary: React.FC<SummaryProps> = ({ subtotal, delivery, total }) => {
  const remaining = FREE_DELIVERY_FROM - subtotal;

  return (
    <div className="space-y-4 text-primary-black-90">
      <dl className="space-y-3 border-y-2 border-secondary-green-100/10 py-4 text-sm md:space-y-4 lg:text-lg">
        <div className="flex items-center justify-between">
          <dt>Sub Total</dt>
          <dd>{naira(subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Delivery</dt>
          <dd>
            {delivery > 0 ? (
              naira(delivery)
            ) : (
              <>
                <s className="mr-2 text-[#8E8E8E]">{naira(DELIVERY_FEE)}</s>
                <span className="font-medium text-secondary-green-100">
                  Free
                </span>
              </>
            )}
          </dd>
        </div>
        <div className="flex items-center justify-between border-t-2 border-secondary-green-100/10 pt-3 text-base font-semibold md:pt-4 lg:text-xl">
          <dt>Total</dt>
          <dd>{naira(total)}</dd>
        </div>
      </dl>

      {remaining > 0 && (
        <div className="rounded-[11px] bg-secondary-green-100/10 p-3 text-xs md:rounded-[15px] md:text-sm">
          <p>
            Add <strong>{naira(remaining)}</strong> more for free delivery
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-secondary-green-100 transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${(subtotal / FREE_DELIVERY_FROM) * 100}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Summary;
