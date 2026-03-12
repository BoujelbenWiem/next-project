'use client'
import { useState } from "react";
import './ProductDetail.scss' 
import { cartActions } from "@/lib/slices/cartSlice";
import { uiActions } from "@/lib/slices/uiSlice";
import { syncCart } from "@/lib/slices/cartSlice";
import { useAppDispatch } from "@/lib/hooks";
import type { Product } from "@/modals/Product";
import useSWR from "swr";
import { getProductById } from "@/services/products.service";

export default function Quantity({ productId }: { productId: string }) {
    const [quantity, setQuantity] = useState(1);
    const dispatch = useAppDispatch();

  const fetcher = (id: string) => getProductById(id);
    const { data: product, error, isLoading } = useSWR<Product>(
        productId ? `product-${productId}` : null, 
        () => fetcher(productId),
        {
            revalidateOnFocus: false, 
            revalidateOnReconnect: false, 
            refreshInterval: 0, 
            dedupingInterval: 60000, 
        }
    );

    if (isLoading) {
        return (
            <div className="cart-item cart-item--loading">
                <div className="cart-item__skeleton" />
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="cart-item cart-item--error">
                <p>Error loading product</p>
            </div>
        );
    }
    
 const handleAddToCart = () => {
  dispatch(cartActions.addItemToCart({ product, quantity: quantity }));
  dispatch(syncCart());
  dispatch(uiActions.showNotification({
    status: "success",
    title: "Added to Cart",
    message: `${quantity} x ${product.name} added to your cart. <a href="/cart">View Cart</a>`
  }));
};
 

    return (
        <div className="purchase-section">
            <form>
                <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="quantity-input"
                />
                <button type="button" className="add-btn" onClick={handleAddToCart}>
                    Add to cart
                </button>
            </form>
        </div>
    );
}