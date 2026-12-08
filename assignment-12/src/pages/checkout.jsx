import { useDispatch, useSelector } from "react-redux";

import { addOrder } from "../features/orders/ordersSlice.js";
import { removeFromCart } from "../features/cart/cartSlice.js";

function Checkout() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const discount = subtotal * 0.10;
  const tax = (subtotal - discount) * 0.05;
  const finalPrice = subtotal - discount + tax;

  const handleCheckout = () => {
    if (!isLoggedIn) {
      alert("Please login before placing an order!");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    dispatch(
      addOrder({
        items: [...cartItems],
        subtotal: subtotal,
        discount: discount,
        tax: tax,
        finalPrice: finalPrice,
      })
    );

    cartItems.forEach((item) => {
      dispatch(removeFromCart(item.id));
    });

    alert("Order placed successfully!");
  };

  return (
    <div className="checkout-section">
      <h2>Checkout</h2>

      <p>Subtotal: ${subtotal.toFixed(2)}</p>

      <p>Discount (10%): -${discount.toFixed(2)}</p>

      <p>Tax (5%): ${tax.toFixed(2)}</p>

      <h3>Final Price: ${finalPrice.toFixed(2)}</h3>

      <button onClick={handleCheckout}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;