import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-800 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">
              Artisan Crafts
            </h3>
            <p className="text-stone-400 mb-4 max-w-md">
              Bringing handcrafted beauty to your home since 2015. Each piece is
              made with love, care, and a commitment to quality craftsmanship.
            </p>
            <div className="flex items-center gap-2 text-amber-500">
              <Heart className="h-4 w-4 fill-current" />
              <span className="text-sm">Made with love in California</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#products"
                  className="hover:text-amber-500 transition-colors"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-amber-500 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-amber-500 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-white font-semibold mb-4">Policies</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/privacy"
                  className="hover:text-amber-500 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="hover:text-amber-500 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/shipping"
                  className="hover:text-amber-500 transition-colors"
                >
                  Shipping & Returns
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-stone-400">
            &copy; {currentYear} Artisan Crafts. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-stone-400">
              Secure payments powered by Stripe
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
