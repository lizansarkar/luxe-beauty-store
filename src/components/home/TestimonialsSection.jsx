import React from "react";
import SectionTitle from "../shared/SectionTitle";
import { Quote } from "lucide-react";

// Luxury Audience Testimonials Mock Data
const testimonials = [
  {
    id: 1,
    name: "Ava Reed",
    role: "Creative Director",
    quote:
      "Luxe Glow Studio feels effortless and cinematic — every product feels like a quiet luxury statement.",
  },
  {
    id: 2,
    name: "Mila Hayes",
    role: "Beauty Editor",
    quote:
      "The blend of modern minimalism with premium texture makes this collection feel instantly iconic.",
  },
  {
    id: 3,
    name: "Noah Lane",
    role: "Style Consultant",
    quote:
      "The glow rituals are elevated without being overdone, and the design is beautifully polished.",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="mx-auto px-4 pb-20 pt-20 md:px-8 lg:px-16 text-base-content transition-colors duration-300 bg-secondary dark:bg-[#1d232a]"
    >
      <div className="max-w-7xl p-2 mx-auto">
        {/* Top Section Header */}
        <div className="mb-14">
          <SectionTitle
            eyebrow="Testimonials"
            title="A premium audience responds to elevated beauty experiences."
            description="Hear from style and beauty leaders who appreciate a subdued, cinematic approach to modern rituals."
          />
        </div>

        {/* Perfect Responsive Grid Layout matching the premium luxury structure */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch justify-center">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="w-full bg-base-200/40 border border-base-content/10 p-8 flex flex-col justify-between transition-all duration-500 hover:border-accent/40 hover:shadow-lg rounded-none group"
            >
              {/* Structural Quote Header Content */}
              <div className="space-y-6">
                {/* Premium Subtle Accent Icon */}
                <div className="text-accent/30 transition-colors duration-300 group-hover:text-accent/60">
                  <Quote
                    size={32}
                    strokeWidth={1}
                    fill="currentColor"
                    className="opacity-40"
                  />
                </div>

                {/* Review Quote Text (Luxury Serif Style) */}
                <p className="font-serif text-lg italic leading-relaxed text-base-content tracking-wide">
                  “{item.quote}”
                </p>
              </div>

              {/* Author Meta Details Separated and Pushed to Bottom */}
              <div className="mt-8 pt-6 border-t border-base-content/5 space-y-0.5">
                <h4 className="font-sans font-semibold text-sm tracking-wider text-base-content uppercase">
                  {item.name}
                </h4>
                <p className="text-xs text-base-content/60 font-light tracking-wide">
                  {item.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
