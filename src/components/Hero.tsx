import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-100 via-amber-50 to-stone-100">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-stone-200/40 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-800 mb-6">
          Handcrafted with
          <span className="block text-amber-700">Love & Care</span>
        </h1>

        <p className="max-w-2xl mx-auto text-xl text-stone-600 mb-10">
          Discover unique, artisan-made crafts that bring warmth and character to your home.
          Each piece tells a story of tradition, skill, and passion.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#products"
            className="inline-flex items-center justify-center px-8 py-4 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Shop Collection
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-800 font-semibold rounded-lg hover:bg-stone-50 transition-colors border border-stone-200 shadow-lg hover:shadow-xl"
          >
            Our Story
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#products" aria-label="Scroll to products">
            <ArrowDown className="h-8 w-8 text-stone-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
