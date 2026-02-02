import Stripe from "stripe";

// Initialize Stripe with secret key - server-side only
// The secret key should never be exposed to the client
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  throw new Error(
    "STRIPE_SECRET_KEY is not set. Please add it to your environment variables."
  );
}

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: "2026-01-28.clover",
  typescript: true,
});

// Validate that a string is a valid product ID format
export function isValidProductId(id: string): boolean {
  // Only allow alphanumeric characters, hyphens, and underscores
  // Max length of 100 characters
  const validIdPattern = /^[a-zA-Z0-9_-]{1,100}$/;
  return validIdPattern.test(id);
}

// Validate price is a positive integer (cents)
export function isValidPrice(price: number): boolean {
  return Number.isInteger(price) && price > 0 && price <= 99999999; // Max $999,999.99
}

// Validate quantity
export function isValidQuantity(quantity: number): boolean {
  return Number.isInteger(quantity) && quantity > 0 && quantity <= 100;
}
