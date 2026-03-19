'use client';


import './MiniCart.scss';
import { MdShoppingCart } from 'react-icons/md';
import type { Cart } from '../../modals/Cart';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/lib/hooks';
const MiniCart = () => {
    const cart = useAppSelector((state: { cart: Cart }) => state.cart);
    const cartItemCount = cart.items.length;
    const router = useRouter();
    const cartTotal=cart.total;
   
    return (
        <div className="mini-cart"  onClick={() => router.push('/cart')}> 
         {cartItemCount > 0 && <span className="mini-cart__total">${cartTotal.toFixed(2)}</span>}
            <span className="mini-cart__total"><MdShoppingCart /></span>

            <span className="mini-cart__badge">
          {cartItemCount}
        </span>
       
        </div>
    )
}

export default MiniCart;