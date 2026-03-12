'use client';
import "./CartList.scss";
import CartItemComp from "./cartItemComp";
import CartSummary from "./cartSummary";
import type { Cart } from "../../modals/Cart";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

const CartList = () => {

  const cart = useSelector((state: { cart: Cart }) => state.cart);
  const router = useRouter();

  const handleCheckout = () => {
    router.push("/checkout");
  };
 

  return (
    <div className="cart-page">
      <div className="cart-items">
        <h2>Your Items</h2>

        {cart.items.length === 0 ? (
          <div className="empty-cart">Your cart is empty</div>
        ) : (
          cart.items.map(item => (
            <CartItemComp key={item.id} item={item} />
          ))
        )}
      </div>

      <div className="cart-summary-wrapper">
        <CartSummary cart={cart} />
        <div >
         
          <button
        className="cart-summary-wrapper__checkout"
        disabled={cart.items.length === 0}
        onClick={handleCheckout}
      >
        Proceed to Checkout
      </button >
        </div>
      </div>
    </div>
  );
};

export default CartList;