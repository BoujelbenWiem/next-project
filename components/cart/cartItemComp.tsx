'use client';
import { useAppDispatch } from "@/lib/hooks";
import { cartActions,syncCart } from "@/lib/slices/cartSlice";
import type { CartItem } from "../../modals/Cart";
import type { Product } from "../../modals/Product";
import './CartItemComp.scss';
import { getProductById } from "../../services/products.service";
import useSWR from 'swr';
import Image from "next/image";

type CartItemProps = {
    item: CartItem;
}


const fetcher = (id: string) => getProductById(id);

const CartItemComp: React.FC<CartItemProps> = ({ item }) => {
    const dispatch = useAppDispatch();
    const productId = item.id;

    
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

    const increaseQty = () => {
        dispatch(cartActions.addItemToCart({ product: item, quantity: 1 }));
        dispatch(syncCart());
    };

    const decreaseQty = () => {
        if (item.qty > 1) {
            dispatch(cartActions.addItemToCart({ product: item, quantity: -1 }));
            dispatch(syncCart());
        }
    };

    const removeItem = () => {
        dispatch(cartActions.removeItemFromCart(item.id));
        dispatch(syncCart());
    };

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
                <button onClick={removeItem}>Remove</button>
            </div>
        );
    }


    return (
        <div className="cart-item">

      <Image
        src={`/images/products/${product?.categoryName}/${item.imageName}`}
        alt={item.name}
        width={100}
        height={100}
      />

      <div className="cart-item__info">
        <h4>{item.name}</h4>
        <p>${item.price}</p>
      </div>

      <div className="cart-item__qty">
        <button onClick={decreaseQty}>-</button>
        <span>{item.qty}</span>
        <button onClick={increaseQty}>+</button>
      </div>

      <div className="cart-item__total">
        ${(item.price * item.qty).toFixed(2)}
      </div>

      <button
        className="cart-item__remove"
        onClick={removeItem}
      >
        ✕
      </button>

    </div>
    );
} 

export default CartItemComp;
