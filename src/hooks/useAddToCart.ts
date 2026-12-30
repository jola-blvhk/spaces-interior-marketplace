import { useAppDispatch, useAppSelector } from "@/redux";
import { cartActions } from "@/redux/cart-slice";
import { Product } from "@/app/utils/allProducts";
import { ROUTES } from "@/app/utils/routes";
import useToast from "./useToast";

// Adds a product to the cart and says so.
const useAddToCart = (product: Product) => {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  // How many are in the cart, in any size or colour.
  const inCart = useAppSelector((state) =>
    state.cart.itemsList
      .filter(({ id }) => id === product.id)
      .reduce((sum, { quantity }) => sum + quantity, 0)
  );

  const addToCart = (size: string, color: string, quantity = 1) => {
    const { id, name, image, sizes } = product;
    dispatch(cartActions.addToCart({ id, size, color, quantity }));
    showToast({
      type: "success",
      title: "Added to cart",
      message: [
        quantity > 1 ? `${quantity} x ${name}` : name,
        ...(sizes.length > 1 ? [size] : []),
        ...(inCart > 0 ? [`${inCart + quantity} now in your cart`] : []),
      ].join(", "),
      image,
      action: { label: "View cart", href: ROUTES.Cart },
      group: `cart-${id}`,
    });
  };

  return { addToCart, inCart };
};

export default useAddToCart;
