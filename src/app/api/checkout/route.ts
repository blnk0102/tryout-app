import { NextRequest, NextResponse } from "next/server";
import { stripe, isValidProductId, isValidPrice, isValidQuantity } from "@/lib/stripe";
import { products } from "@/data/products";

// Rate limiting map (in production, use Redis or similar)
const requestCounts = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT = 10; // requests
const RATE_WINDOW = 60000; // 1 minute in milliseconds

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = requestCounts.get(ip);

  if (!record || now - record.timestamp > RATE_WINDOW) {
    requestCounts.set(ip, { count: 1, timestamp: now });
    return false;
  }

  if (record.count >= RATE_LIMIT) {
    return true;
  }

  record.count++;
  return false;
}

interface CheckoutItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get("x-forwarded-for") ||
               request.headers.get("x-real-ip") ||
               "unknown";

    // Check rate limit
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // Parse request body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }

    const { items } = body as { items?: CheckoutItem[] };

    // Validate items array
    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    // Limit number of items
    if (items.length > 50) {
      return NextResponse.json(
        { error: "Too many items in cart" },
        { status: 400 }
      );
    }

    // Validate and sanitize each item
    const validatedItems: CheckoutItem[] = [];

    for (const item of items) {
      // Validate item structure
      if (!item || typeof item !== "object") {
        return NextResponse.json(
          { error: "Invalid item format" },
          { status: 400 }
        );
      }

      // Validate product ID
      if (!item.id || !isValidProductId(item.id)) {
        return NextResponse.json(
          { error: "Invalid product ID" },
          { status: 400 }
        );
      }

      // Verify product exists in our catalog (prevent price manipulation)
      const catalogProduct = products.find((p) => p.id === item.id);
      if (!catalogProduct) {
        return NextResponse.json(
          { error: `Product not found: ${item.id}` },
          { status: 400 }
        );
      }

      // Use the price from our catalog, not from the client
      // This prevents price manipulation attacks
      if (!isValidPrice(catalogProduct.price)) {
        return NextResponse.json(
          { error: "Invalid product price" },
          { status: 400 }
        );
      }

      // Validate quantity
      if (!item.quantity || !isValidQuantity(item.quantity)) {
        return NextResponse.json(
          { error: "Invalid quantity" },
          { status: 400 }
        );
      }

      // Check if product is in stock
      if (!catalogProduct.inStock) {
        return NextResponse.json(
          { error: `Product out of stock: ${catalogProduct.name}` },
          { status: 400 }
        );
      }

      validatedItems.push({
        id: catalogProduct.id,
        name: catalogProduct.name,
        price: catalogProduct.price, // Use catalog price, not client price
        quantity: item.quantity,
      });
    }

    // Get the app URL for redirects
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: validatedItems.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
          },
          unit_amount: item.price, // Price in cents
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/checkout/cancel`,
      // Security: Expire session after 30 minutes
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
      // Collect billing address for fraud prevention
      billing_address_collection: "required",
      // Enable automatic tax calculation if configured
      // automatic_tax: { enabled: true },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);

    // Don't expose internal error details to the client
    return NextResponse.json(
      { error: "An error occurred during checkout. Please try again." },
      { status: 500 }
    );
  }
}

// Only allow POST method
export async function GET() {
  return NextResponse.json(
    { error: "Method not allowed" },
    { status: 405 }
  );
}
