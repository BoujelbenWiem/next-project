// lib/slices/cartSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Cart } from "../../modals/Cart";
import { getCartById, createCart, updateCart, deleteCart, createOrder } from "../../services/carts.service";
import type { Customer } from "../../modals/Customer";
import { uiActions } from "./uiSlice";

const TAX_RATE = 0.1;

const calculateTotals = (items: Cart["items"]) => {
  const subTotal = items.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const roundedSubTotal = Number(subTotal.toFixed(2));
  
  const tax = Number((roundedSubTotal * TAX_RATE).toFixed(2));
  const total = Number((roundedSubTotal + tax).toFixed(2));

  return {
    subTotal: roundedSubTotal,
    tax,
    total
  };
};

// ✅ Adapté pour Next.js (pas de localStorage direct)
export const syncCart = createAsyncThunk(
  "cart/syncCart",
  async (_, { getState }) => {
    const state = getState() as { cart: Cart };
    const cart = state.cart;
    
    // ✅ Utilisation d'un cookie ou localStorage côté client uniquement
    const cartId = typeof window !== 'undefined' ? localStorage.getItem("cartId") : null;

    if (!cartId) {
      const newCart = await createCart(cart);
      console.log("Cart created successfully", { cart: newCart, cartId: newCart.id });

      if (typeof window !== 'undefined') {
        localStorage.setItem("cartId", newCart.id);
      }
      return newCart;
    }

    const updatedCart = await updateCart(cartId, cart);
    return updatedCart;
  }
);

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async () => {
    const cartId = typeof window !== 'undefined' ? localStorage.getItem("cartId") : null;
    console.log("Fetching cart with ID:", cartId);
    
    if (cartId) {
      return await getCartById(cartId);
    }
    return null;
  }
);

export const confirmOrder = createAsyncThunk(
  "cart/confirmOrder",
  async (
    { customer, paymentMethod }: { customer: Customer; paymentMethod: string },
    { getState, dispatch }
  ) => {
    try {
      const state = getState() as { cart: Cart };
      const cart = state.cart;
      const cartId = typeof window !== 'undefined' ? localStorage.getItem("cartId") : null;

      if (!cartId) {
        throw new Error("No cart to confirm");
      }
      
      await createOrder(cart, customer, paymentMethod);
      console.log("Order created successfully", { cart, customer, paymentMethod });
      await deleteCart(cartId);
      console.log("Cart deleted successfully", { cartId, cart });

      if (typeof window !== 'undefined') {
        localStorage.removeItem("cartId");
      }
      
      dispatch(cartActions.clearCart());
      dispatch(uiActions.showNotification({ 
        status: "success", 
        title: "Order Placed", 
        message: "Your order has been placed successfully!" 
      }));

      return true;
    } catch (error) {
      let message = "Failed to place order. Please try again.";
      if (error instanceof Error) {
        message = error.message;
      }
      dispatch(uiActions.showNotification({ 
        status: "error", 
        title: "Order Failed", 
        message 
      }));
      throw error;
    }
  }
);

// ✅ État initial sans accès direct à localStorage
const initialCartState: Cart = {
  id: "",
  total: 0,
  subTotal: 0,
  tax: 0,
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState: initialCartState,
  reducers: {
    addItemToCart(state, action) {
      const { product, quantity } = action.payload;
      console.log("discount rate", product.discountRate);
      const discountedPrice = Number((product.price * (1 - (product.discountRate / 100))).toFixed(2));
      console.log("discounted price", discountedPrice);
      
      const existingItem = state.items.find(item => item.id === product.id);
      if (existingItem) {
        existingItem.qty += quantity;
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          imageName: product.imageName,
          price: discountedPrice,
          qty: quantity,
        });
      }
      
      const totals = calculateTotals(state.items);
      state.subTotal = totals.subTotal;
      state.tax = totals.tax;
      state.total = totals.total;
    },

    removeItemFromCart(state, action) {
      const itemId = action.payload;
      state.items = state.items.filter(item => item.id !== itemId);
      const totals = calculateTotals(state.items);
      state.subTotal = totals.subTotal;
      state.tax = totals.tax;
      state.total = totals.total;
    },

    updateItemQuantity(state, action) {
      const { itemId, quantity } = action.payload;
      const existingItem = state.items.find(item => item.id === itemId);
      if (existingItem) {
        existingItem.qty = quantity;
        const totals = calculateTotals(state.items);
        state.subTotal = totals.subTotal;
        state.tax = totals.tax;
        state.total = totals.total;
      }
    },

    clearCart() {
      return { ...initialCartState };
    },

    // ✅ Nouvelle action pour hydrater depuis localStorage
    hydrateCart(state, action) {
      return { ...state, ...action.payload };
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchCart.fulfilled, (_, action) => {
      if (!action.payload) return initialCartState;
      return action.payload;
    });

    builder.addCase(syncCart.fulfilled, (_, action) => {
      return action.payload;
    });

    builder.addCase(confirmOrder.fulfilled, () => {
      return initialCartState;
    });
  }
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;