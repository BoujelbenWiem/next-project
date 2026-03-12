'use client';
import CartList from "@/components/cart/cartList";
import { Suspense } from "react";

function CartPage() {
    return (
        <div>  
            <h1>Shopping Cart</h1>
            <Suspense fallback={<div className="loading-placeholder">Loading...</div>}>
            <CartList />
            </Suspense>
        </div>
    )
}   

      



export default CartPage;