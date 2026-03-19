'use server'
import { revalidatePath } from 'next/cache';
import

function isInvalidText(text ?: string): boolean {
  return !text || text.trim() === '';
}

export async function submitOrder(formData: Customer) {
    const dispatch = useAppDispatch();

    const Customer ={
        email: formData.email,
        phone: formData.phone,
        note: formData.note,
        billingAdress: formData.billingAdress,
        shippingAdress: formData.shippingAdress,
    }
    if (isInvalidText(Customer.email) || isInvalidText(Customer.phone)|| isInvalidText(Customer.billingAdress.firstName) || isInvalidText(Customer.billingAdress.lastName) || isInvalidText(Customer.billingAdress.street) || isInvalidText(Customer.billingAdress.zipCode) || isInvalidText(Customer.billingAdress.city) || isInvalidText(Customer.billingAdress.country)|| isInvalidText(Customer.shippingAdress.firstName) || isInvalidText(Customer.shippingAdress.lastName) || isInvalidText(Customer.shippingAdress.street) || isInvalidText(Customer.shippingAdress.zipCode) || isInvalidText(Customer.shippingAdress.city) || isInvalidText(Customer.shippingAdress.country)|| !Customer.email.includes("@")|| !/^\+?\d{7,15}$/.test(Customer.phone)|| (Customer.paymentMethod !== "credit_card" && Customer.paymentMethod !== "paypal"&& Customer.paymentMethod !== "paypal")) {
        return { message: "Email and phone are required." };
    }
    
    await dispatch(confirmOrder({ customer: Customer, paymentMethod: Customer.paymentMethod })).unwrap();
    revalidatePath('/cart');
    redirect('/'); 
    
}