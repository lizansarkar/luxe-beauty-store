import React from "react";
import SectionTitle from "../shared/SectionTitle";
import {
  Sparkles,
  Heart,
  Scissors,
  Smile,
  Star,
  ShieldCheck,
} from "lucide-react";

const SERVICES_DATA = [
  {
    id: 1,
    title: "Beauty Consultations",
    description:
      "Personalized skin and scent appointments designed to elevate your daily ritual.",
    price: "$45.00",
    icon: Sparkles,
  },
  {
    id: 2,
    title: "Luxury Glow Rituals",
    description:
      "High-touch treatments combining advanced formulas with sophisticated techniques.",
    price: "$120.00",
    icon: Heart,
  },
  {
    id: 3,
    title: "Refined Hair Styling",
    description:
      "Precision cuts, blowouts, and custom styling tailored for modern elegance and every occasion.",
    price: "$85.00",
    icon: Scissors,
  },
  {
    id: 4,
    title: "Facial Treatments",
    description:
      "Rejuvenating facials designed to refresh, restore, and leave your skin with a radiant glow.",
    price: "$95.00",
    icon: Smile,
  },
  {
    id: 5,
    title: "Bridal Packages",
    description:
      "Complete and premium bridal styling from head to toe for your most memorable and special day.",
    price: "$250.00",
    icon: Star,
  },
  {
    id: 6,
    title: "Advanced Skin Therapy",
    description:
      "Clinical grade non-invasive treatments targeting deep renewal and structural skin balance.",
    price: "$140.00",
    icon: ShieldCheck,
  },
];

export default function ServicesSection({ customServices }) {
  // Fallback to luxury mock data if no props are provided
  const displayServices =
    customServices && customServices.length > 0
      ? customServices
      : SERVICES_DATA;

  return (
    <section id="services" className="py-20 bg-white dark:bg-[#1d232a]">
      <div className="mx-auto max-w-7xl p-2">
        {/* Top Header Section */}
        <div className="mb-14">
          <h4 className="text-2xl md:text-4xl font-bold text-primary dark:text-white">
            Our Signature Services
          </h4>
        </div>

        {/* Perfect Responsive Grid Layout matching the luxury uploaded image */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch justify-center">
          {displayServices.map((service, index) => {
            // Dynamic icon assignment or fallback
            const ServiceIcon = service.icon || Sparkles;

            return (
              <article
                key={service.id || index}
                className="w-full bg-secondary border border-black/5 p-8 flex flex-col items-center text-center transition-all duration-500 hover:border-[#d4af37]/60 hover:shadow-[0_15px_40px_rgba(212,175,55,0.08)] rounded-none group dark:bg-white/8 "
              >
                {/* Circular Luxury Gold Icon Container */}
                <div className="w-16 h-16 rounded-full border border-black/5 flex items-center justify-center text-[#d4af37] bg-black/5 mb-6 transition-colors duration-300 group-hover:border-[#d4af37]/40">
                  <ServiceIcon size={24} strokeWidth={1.2} />
                </div>

                {/* Service Title (Serif Font in Primary Dark Tone for Contrast) */}
                <h3 className="font-serif text-2xl font-medium tracking-wide text-[#1b1b1d] mb-4">
                  {service.title}
                </h3>

                {/* Service Description (Sophisticated Muted Dark Gray) */}
                <p className="text-gray-600 font-light text-xs sm:text-sm leading-relaxed tracking-wide mb-6 flex-grow max-w-xs">
                  {service.description}
                </p>

                {/* Service Price Label */}
                <span className="text-[#d4af37] font-serif text-lg tracking-wider mb-6 block">
                  {service.price || "Contact Us"}
                </span>

                {/* Premium Action Button (Book/Add to Cart) */}
                <button
                  onClick={() =>
                    console.log(`Service selected: ${service.title}`)
                  }
                  className="w-full py-3 bg-transparent hover:bg-[#d4af37] text-[#1b1b1d] hover:text-[#f9f6f1] border border-[#d4af37] font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer rounded-none"
                >
                  Book Service
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
