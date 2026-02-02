import type { Metadata } from "next";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Artisan Crafts - Handmade with Love",
  description:
    "Discover unique, handcrafted items made with love and care. Shop our collection of artisan-made home decor, kitchen items, and accessories.",
  keywords: [
    "handmade",
    "crafts",
    "artisan",
    "home decor",
    "handcrafted",
    "gifts",
  ],
  authors: [{ name: "Artisan Crafts" }],
  openGraph: {
    title: "Artisan Crafts - Handmade with Love",
    description:
      "Discover unique, handcrafted items made with love and care.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
