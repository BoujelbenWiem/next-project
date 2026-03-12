// lib/validation.ts
import type { Customer } from '@/modals/Customer';

function isInvalidText(text?: string) {
  return !text || text.trim() === '';
}

export function validateOrder(customer: Customer): string | null {
  if (isInvalidText(customer.email) || !customer.email.includes('@'))
    return 'Valid email is required.';
  if (isInvalidText(customer.phone) || !/^\+?\d{7,15}$/.test(customer.phone))
    return 'Valid phone number is required.';
  if (isInvalidText(customer.billingAdress.firstName) || isInvalidText(customer.billingAdress.lastName) || isInvalidText(customer.billingAdress.street) || isInvalidText(customer.billingAdress.zipCode) || isInvalidText(customer.billingAdress.city) || isInvalidText(customer.billingAdress.country)|| isInvalidText(customer.shippingAdress.firstName) || isInvalidText(customer.shippingAdress.lastName) || isInvalidText(customer.shippingAdress.street) || isInvalidText(customer.shippingAdress.zipCode) || isInvalidText(customer.shippingAdress.city) || isInvalidText(customer.shippingAdress.country))
    return 'Please fill in all billing address fields.';
  
  return null; 
}