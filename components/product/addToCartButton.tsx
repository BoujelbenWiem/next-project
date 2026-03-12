'use client'

import { useAppDispatch } from "@/lib/hooks";
import { cartActions, syncCart } from "@/lib/slices/cartSlice";
import { uiActions } from "@/lib/slices/uiSlice";
import type { Product } from "@/modals/Product";
import "./AddToCartButton.scss";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  showNotification?: boolean;
}

export default function AddToCartButton({ 
  product, 
  quantity = 1,
  showNotification = true
}: AddToCartButtonProps) {
  const dispatch = useAppDispatch();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); // Empêcher la navigation du Link parent
    e.stopPropagation();
    
    try {
      
      dispatch(cartActions.addItemToCart({ 
        product, 
        quantity 
      }));
      
      
      await dispatch(syncCart()).unwrap();
      
      
      if (showNotification) {
        dispatch(uiActions.showNotification({
          status: "success",
          title: "Added to Cart",
          message: `${quantity} x ${product.name} added to your cart. <a href="/cart">View Cart</a>`
        }));
      }

    } catch (error) {
      console.error("Error adding to cart:", error);
      
      if (showNotification) {
        dispatch(uiActions.showNotification({
          status: "error",
          title: "Error",
          message: "Failed to add item to cart"
        }));
      }
      
    } 
  };

  return (
    <button
      className="add-to-cart-btn"
      onClick={handleAddToCart}
      aria-label="Add to cart"
    >
      Add to Cart 

    </button>
  );
}