import Cart from "../Components/Cart/Cart";
import { useCart } from "../store/CartContext";

function CartPage() {
  const { cartItems, increaseQty, decreaseQty, removeItem } = useCart();

  return (
    <Cart
      cartItems={cartItems}
      onIncrease={increaseQty}
      onDecrease={decreaseQty}
      onRemove={removeItem}
    />
  );
}

export default CartPage;




