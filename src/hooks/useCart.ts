import { useAppSelector } from "@/redux";
import { findProduct, priceFor } from "@/app/utils/allProducts";
import { fromNaira } from "@/app/utils/currency";
import { deliveryFor } from "@/app/utils/delivery";

// The cart with current prices, leaving out products that are no longer sold.
// Every amount is in the shopper's currency. Each price is converted before
// adding up, so the totals always match the prices on screen.
const useCart = () => {
  const currency = useAppSelector((state) => state.currency.code);
  const country = useAppSelector((state) => state.delivery.country);
  const lines = useAppSelector((state) => state.cart.itemsList).flatMap(
    (item) => {
      const product = findProduct(item.id);
      if (!product) return [];
      const price = fromNaira(priceFor(product, item.size), currency);
      return [{ item, product, price, total: price * item.quantity }];
    }
  );
  const subtotal = lines.reduce((sum, { total }) => sum + total, 0);
  const delivery = deliveryFor(subtotal, currency, country);

  return {
    currency,
    lines,
    count: lines.reduce((sum, { item }) => sum + item.quantity, 0),
    subtotal,
    delivery,
    total: subtotal + delivery.fee,
  };
};

export default useCart;
