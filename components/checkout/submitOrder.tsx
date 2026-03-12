import { Cart } from "@/modals/Cart";

export default function SubmitOrder({ cart, isLoading }: { cart: Cart; isLoading: boolean }) {
    return (
        <button
            type="submit"
            className="submit"
            disabled={cart.items.length === 0 || isLoading}
        >
            {isLoading ? 'Placing Order...' : 'Place Order'}
        </button>
    );
}