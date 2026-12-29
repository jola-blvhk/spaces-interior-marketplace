import { useAppSelector } from "@/redux";
import { findProduct, priceFor } from "@/app/utils/allProducts";
import { deliveryFee } from "@/app/utils/delivery";

// The cart with current prices, leaving out products that are no longer sold.
const useCart = () => {
  const lines = useAppSelector((state) => state.cart.itemsList).flatMap(
    (item) => {
      const product = findProduct(item.id);
      if (!product) return [];
      const price = priceFor(product, item.size);
      return [{ item, product, price, total: price * item.quantity }];
    }
  );
  const subtotal = lines.reduce((sum, { total }) => sum + total, 0);
  const delivery = deliveryFee(subtotal);

  return {
    lines,
    count: lines.reduce((sum, { item }) => sum + item.quantity, 0),
    subtotal,
    delivery,
    total: subtotal + delivery,
  };
};

export default useCart;
