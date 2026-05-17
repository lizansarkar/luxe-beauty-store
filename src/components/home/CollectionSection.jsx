import React from "react";
import Button from "../shared/Button";

// Luxury Collection Mock Data with specific preview assets
const collections = [
  {
    id: 1,
    title: "Evening Radiance",
    description:
      "Soft amber tones and luminous textures for the modern night ritual.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1100&q=80",
  },
  {
    id: 2,
    title: "Daylight Silk",
    description: "Clean minimal beauty with refined glow and tactile softness.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAu5-DJ0cFkO6_2e-HAT5Qfubmojb1Fwd31w&s",
  },
];

export default function CollectionSection() {
  return (
    <section
      id="collection"
      className="mx-auto px-4 pb-20 pt-20 md:px-8 lg:px-16 text-base-content transition-colors duration-300 dark:bg-[#1d232a]"
    >
      <div className="max-w-7xl p-2 mx-auto">
        {/* Split Grid Layout adjusting smoothly for layout ratios */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          {/* Left Informational Content Column */}
          <div className="space-y-8 flex flex-col items-start">
            <h4>
              <span className="text-[16px] text-accent font-semibold block mb-5">
                Curated Collections
              </span>
              <span className="font-serif text-3xl md:text-5xl font-bold tracking-wide text-base-content">
                Timeless Beauty, Curated for You
              </span>
            </h4>
            <p className="max-w-xl text-sm leading-7 text-base-content/70 font-light tracking-wide">
              Each collection is crafted to feel timeless and modern at once,
              with soft finishes and polished details that highlight premium
              elegance.
            </p>
            <Button className="px-8 py-4 bg-accent font-bold text-xs uppercase tracking-widest cursor-pointer hover:opacity-90 transition-all rounded-none border-none text-primary">
              View Collection
            </Button>
          </div>

          {/* Right Gallery Grid Column */}
          <div className="grid gap-6 sm:grid-cols-2">
            {collections.map((item) => (
              <div
                key={item.id}
                className="w-full bg-base-200/40 border border-base-content/10 flex flex-col transition-all duration-500 hover:border-accent/40 hover:shadow-lg rounded-none group"
              >
                {/* Media Container with Smooth Scale Animation */}
                <div className="overflow-hidden w-full h-80 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Text Meta Content Details */}
                <div className="space-y-3 p-6 flex-grow flex flex-col justify-start">
                  <span className="text-[10px] uppercase tracking-[0.35em] text-accent font-semibold block">
                    Collection
                  </span>
                  <h3 className="font-serif text-2xl font-medium tracking-wide text-base-content">
                    {item.title}
                  </h3>
                  <p className="text-base-content/70 font-light text-xs sm:text-sm leading-relaxed tracking-wide">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
