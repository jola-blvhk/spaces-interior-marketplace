export type Currency = "NGN" | "EUR";

export const currencies: { code: Currency; symbol: string; name: string }[] = [
  { code: "NGN", symbol: "₦", name: "Naira" },
  { code: "EUR", symbol: "€", name: "Euros" },
];

// How many naira one euro is worth. Checked on 29 December 2026.
// Prices are kept in naira, so update this when the rate moves.
export const NAIRA_PER_EURO = 1490;

// Euro prices are tidied up: whole euros from €50, otherwise the nearest 50 cents.
export const fromNaira = (naira: number, currency: Currency) => {
  if (currency === "NGN") return naira;
  const euros = naira / NAIRA_PER_EURO;
  return euros >= 50 ? Math.round(euros) : Math.max(Math.round(euros * 2) / 2, 0.5);
};

// For an amount that is already in this currency.
export const formatMoney = (amount: number, currency: Currency) =>
  currency === "NGN"
    ? `₦${amount.toLocaleString("en-GB")}`
    : `€${amount.toLocaleString("en-GB", {
        minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
        maximumFractionDigits: 2,
      })}`;
