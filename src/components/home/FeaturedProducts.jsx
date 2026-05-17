import React from "react";
import SectionTitle from "../shared/SectionTitle";
import Button from "../shared/Button";
import { Sparkles, Leaf, Droplet, Wind, Sun, Smile } from "lucide-react";

// 6 Luxury Beauty Products Mock Data with specific descriptions and icons matching the image style
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Silk Radiance Elixir",
    price: "$85.00",
    description:
      "A precision-crafted elixir for immediate skin illumination and refined texture.",
    icon: Sparkles,
  },
  {
    id: 2,
    name: "Ceramic Ritual Cream",
    price: "$92.00",
    description:
      "Expert, deeply nourishing cream with full ceramic complex for lasting protection.",
    icon: Leaf,
  },
  {
    id: 3,
    name: "Glow-Infused Serum",
    price: "$78.00",
    description:
      "Professional-grade serum, deeply infusing skin with essential luminosity and vital ingredients.",
    icon: Droplet,
  },
  {
    id: 4,
    name: "Velvet Scent Silhouette",
    price: "$120.00",
    description:
      "Rejuvenating, complete olfactory experience; a refined, lasting fragrance for a confident, signature aura.",
    icon: Wind,
  },
  {
    id: 5,
    name: "Luminous Finish Balm",
    price: "$65.00",
    description:
      "An artistry-level, flawless finish balm for all-day luminous perfection and comfort.",
    icon: Sun,
  },
  {
    id: 6,
    name: "Hydra-Ritual Concentrate",
    price: "$110.00",
    description:
      "Concentrated, head-to-toe hydra-care for a stunning, visibly hydrated look on your most special day.",
    icon: Smile,
  },
];

export default function FeaturedProducts({ products }) {
  // Fallback to mock data if products prop is empty
  const displayProducts =
    products && products.length > 0 ? products : MOCK_PRODUCTS;

  return (
    <section
      id="products"
      className="mx-auto px-4 pb-20 pt-16 md:px-8 lg:px-16 dark:bg-[#1d232a]"
    >
      <div className="max-w-7xl p-2 mx-auto">
        {/* Header Section aligned with the image reference */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between items-center mb-12">
          <div className="max-w-3xl">
            <h4 className="text-2xl md:text-4xl font-bold text-primary dark:text-white">
              Featured Collection
            </h4>
          </div>
          <div>
            <Button className="px-6 py-3 bg-accent font-bold text-xs uppercase tracking-widest cursor-pointer hover:bg-accent hover:opacity-90 transition-all rounded-none border-none dark:bg-[#d4af37] dark:hover:bg-[#c5a85c]">
              Explore All
            </Button>
          </div>
        </div>

        {/* Grid Layout perfectly matching the uploaded image */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch justify-center">
          {displayProducts.map((product) => {
            // Dynamic icon assignment or fallback
            const CardIcon = product.icon || Sparkles;

            return (
              <div
                key={product.id}
                className="bg-white w-full border border-gray-200/80 p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-md"
              >
                {/* Circular Gold Icon Container */}
                <div className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center text-[#c5a85c] mb-6">
                  <CardIcon size={22} strokeWidth={1.2} />
                </div>

                {/* Product Title (Serif Luxury Font) */}
                <h3 className="font-serif text-2xl font-medium tracking-wide text-gray-900 mb-4">
                  {product.name}
                </h3>

                {/* Product Description */}
                <p className="text-gray-500 font-light text-xs sm:text-sm leading-relaxed tracking-wide mb-6 flex-grow max-w-xs">
                  {product.description}
                </p>

                {/* Product Price */}
                <span className="text-gray-900 font-bold text-base tracking-wider mt-auto">
                  {product.price}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
