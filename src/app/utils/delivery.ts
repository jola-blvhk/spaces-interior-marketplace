import { Currency, fromNaira } from "./currency";

export type DeliveryZone = "nigeria" | "europe";

// SAMPLE FEES in naira, and a sample time. Change these to what you really offer.
export const deliveryZones: Record<
  DeliveryZone,
  { fee: number; freeFrom: number | null; extraTime: string | null }
> = {
  nigeria: { fee: 15000, freeFrom: 500000, extraTime: null },
  europe: { fee: 180000, freeFrom: null, extraTime: "2 to 4 weeks" },
};

// Where we deliver outside Nigeria. Remove any country you can't ship to.
const europeanCountries = [
  "Austria", "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czechia", "Denmark",
  "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "Ireland",
  "Italy", "Latvia", "Lithuania", "Luxembourg", "Malta", "Netherlands",
  "Norway", "Poland", "Portugal", "Romania", "Slovakia", "Slovenia", "Spain",
  "Sweden", "Switzerland", "United Kingdom",
];

export const HOME_COUNTRY = "Nigeria";
export const deliveryCountries = [
  { group: "Africa", countries: [HOME_COUNTRY] },
  { group: "Europe", countries: europeanCountries },
];

export const zoneFor = (country: string): DeliveryZone =>
  europeanCountries.includes(country) ? "europe" : "nigeria";

// Delivery for a subtotal, with every amount in the shopper's currency.
export const deliveryFor = (
  subtotal: number,
  currency: Currency,
  country: string
) => {
  const zone = deliveryZones[zoneFor(country)];
  const fullFee = fromNaira(zone.fee, currency);
  const freeFrom =
    zone.freeFrom === null ? null : fromNaira(zone.freeFrom, currency);
  const isFree = freeFrom !== null && subtotal >= freeFrom;

  return {
    fullFee,
    fee: subtotal === 0 || isFree ? 0 : fullFee,
    isFree,
    // How far off free delivery is, where it's offered and not reached yet
    toFree:
      freeFrom === null || isFree
        ? null
        : { remaining: freeFrom - subtotal, progress: subtotal / freeFrom },
    extraTime: zone.extraTime,
  };
};
