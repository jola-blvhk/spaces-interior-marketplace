// SAMPLE FEES in naira. Change these to what you really charge.
export const DELIVERY_FEE = 15000;
export const FREE_DELIVERY_FROM = 500000;

export const deliveryFee = (subtotal: number) =>
  subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
