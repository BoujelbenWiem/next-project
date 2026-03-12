'use client';
import AddressForm from "./adressForm";
import PaymentForm from "./paymentForm";
import './CheckoutForm.scss';
import type { Address } from "@/modals/Customer";
import type { Customer } from "@/modals/Customer";
import { useState } from "react";
import { Cart } from "@/modals/Cart";
import { useSelector } from "react-redux";
import CartSummary from "../cart/cartSummary";
import { validateOrder } from "@/lib/validation";
import { confirmOrder } from "@/lib/slices/cartSlice";
import { useAppDispatch } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import SubmitOrder from "./submitOrder";

function CheckoutForm(){
    const dispatch = useAppDispatch();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState<Customer>({
        email: "",
        phone: "",
        note: "",
        billingAdress: {    
            civility: "",
            firstName: "",
            lastName: "",
            zipCode: "",    
            street: "",
            companyName: "",
            country: "",
            city: "",
        },
        shippingAdress: {
            civility: "",
            firstName: "",
            lastName: "",
            zipCode: "",    
            street: "",
            companyName: "",
            country: "",
            city: "",
        },
        paymentMethod: "credit_card",
    });
     
    const [showShippingAddress, setShowShippingAddress] = useState(true); 
    const cart = useSelector((state: { cart: Cart }) => state.cart);
    const updateBilling = (field: keyof Address, value: string) => {
        setFormData((prev) => ({
            ...prev,
            billingAdress: {
                ...prev.billingAdress,
                [field]: value
            }
        }));
    };

    const updateShipping = (field: keyof Address, value: string) => {
        setFormData((prev) => ({
            ...prev,
            shippingAdress: {
                ...prev.shippingAdress,
                [field]: value
            }
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        const customer: Customer = {
            ...formData,
            shippingAdress: showShippingAddress ? formData.billingAdress : formData.shippingAdress,
        };
        const validationError = validateOrder(customer);
        if (validationError) {
            setError(validationError);
            return;
        }
        setIsSubmitting(true);
        try {
            await dispatch(confirmOrder({ customer, paymentMethod: formData.paymentMethod })).unwrap();
            router.push('/');
        } catch {
            setError('Failed to place order. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="checkout-form">
            <h2>Checkout</h2>
            {error && <p className="checkout-form__error">{error}</p>}
            <form onSubmit={handleSubmit}>
                    <div className="checkout-form__main">
                        <div className="checkout-form__section">
                        <h3>Contact Information</h3>
                        
                        <label>
                            <span>Email Address <span className="required-mark">*</span></span>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                                }
                                required
                                placeholder="your@email.com"
                            />
                        </label>

                        <label>
                            <span>Phone Number <span className="required-mark">*</span></span>
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) =>
                                    setFormData((prev) => ({ ...prev, phone: e.target.value }))
                                }
                                required
                                placeholder="+216 XX XXX XXX"
                            />
                            
                        </label>
                    </div>

                    <AddressForm
                        title="Billing Address"
                        address={formData.billingAdress}
                    
                        onChange={updateBilling}
                    />

                    <div className="checkout-form__section">
                        <h3>Shipping Address</h3>
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={!showShippingAddress}
                                onChange={() => setShowShippingAddress(!showShippingAddress)}
                            />
                            Add a different shipping address
                        </label>

                        {!showShippingAddress && (
                            <AddressForm
                                title="Different Shipping Address"
                                address={formData.shippingAdress}
                                onChange={updateShipping}
                            />
                        )}
                    </div>

                    <div className="checkout-form__section">
                        <h3>Order Notes (Optional)</h3>
                        <label>
                            <textarea
                                value={formData.note}
                                onChange={(e) =>
                                    setFormData((prev) => ({ ...prev, note: e.target.value }))
                                }
                                placeholder="Special instructions for delivery, gift notes, etc."
                                rows={4}
                            />
                        </label>
                    </div>
                </div>

                <div className="checkout-form__sidebar">
                    <div className="checkout-form__section sticky">
                        <h3>Your Order</h3>
                        <CartSummary cart={cart} />
                    </div>

                    <div className="checkout-form__section">
                        <h3>Payment Method</h3> <span className="required-mark">*</span>
                        <PaymentForm
                            selectedMethod={formData.paymentMethod}
                            onChange={(method) =>
                                setFormData((prev) => ({ ...prev, paymentMethod: method }))
                            }
                        />
                    </div>

                    <SubmitOrder cart={cart} isLoading={isSubmitting} />
                </div>
            </form>
        </div>
    )
}

export default CheckoutForm;
