import { Heart, Leaf, Award, Users } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Made with Love",
    description:
      "Every item is handcrafted with care and attention to detail by skilled artisans.",
  },
  {
    icon: Leaf,
    title: "Sustainable Materials",
    description:
      "We use eco-friendly, ethically sourced materials to minimize environmental impact.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    description:
      "Each piece meets our rigorous quality standards. We stand behind every creation.",
  },
  {
    icon: Users,
    title: "Supporting Artisans",
    description:
      "Your purchase directly supports independent craftspeople and their families.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl font-serif font-bold text-stone-800 mb-6">
              Crafted by Hand,
              <span className="block text-amber-700">Made with Heart</span>
            </h2>

            <p className="text-lg text-stone-600 mb-6">
              Welcome to Artisan Crafts, where traditional craftsmanship meets modern design.
              We&apos;re a small family-run business dedicated to bringing you unique,
              handmade pieces that add character and warmth to your home.
            </p>

            <p className="text-lg text-stone-600 mb-8">
              Every item in our collection is thoughtfully created by skilled artisans
              using time-honored techniques passed down through generations. When you
              shop with us, you&apos;re not just buying a product - you&apos;re supporting
              a tradition of craftsmanship and bringing home a piece of art.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-amber-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-800">{feature.title}</h3>
                    <p className="text-sm text-stone-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-amber-100 to-stone-200 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto bg-white/50 rounded-full flex items-center justify-center mb-4">
                    <Heart className="h-16 w-16 text-amber-600" />
                  </div>
                  <p className="text-stone-600 font-medium">
                    Crafting beautiful things since 2015
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-amber-200/50 rounded-xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-stone-200/50 rounded-xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
