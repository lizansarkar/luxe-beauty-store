import React from "react";
import SectionTitle from "../shared/SectionTitle";

export default function StorySection() {
  return (
    <section id="story" className="bg-base-100 text-base-content transition-colors duration-300 py-20">
      <div className="mx-auto grid max-w-7xl p-2 gap-12 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        
        {/* Left Story Column */}
        <div className="space-y-8">
          <SectionTitle
            eyebrow="Our story"
            title="Inspired by modern luxury and effortless ritual beauty."
            description="Luxe Glow Studio blends artisan formula design with premium experiences to create a calm, polished, and cinematic beauty destination."
          />
          <p className="max-w-xl text-sm leading-7 text-base-content/70 font-light tracking-wide">
            We believe beauty should feel considered, comfortable, and
            transformative. Every product is crafted to honor skin, scent, and
            the quiet confidence of refined routines.
          </p>
          
          {/* Feature Highlights Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border border-base-content/10 bg-base-200/30 p-6 text-xs sm:text-sm leading-relaxed text-base-content/70 font-light tracking-wide rounded-none">
              Premium formulas with a soft luminous finish.
            </div>
            <div className="border border-base-content/10 bg-base-200/30 p-6 text-xs sm:text-sm leading-relaxed text-base-content/70 font-light tracking-wide rounded-none">
              Clean, minimal design with detailed packaging gestures.
            </div>
          </div>
        </div>

        {/* Right Philosophy Card Column (Luxury Box Layout) */}
        <div className="border border-base-content/10 bg-base-200/40 p-8 shadow-sm rounded-none transition-all duration-500 hover:border-accent/30 relative overflow-hidden group">
          {/* Subtle elegant gradient accent blur block that plays perfectly in both themes */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="border border-base-content/10 bg-base-100/50 p-6 text-sm leading-7 text-base-content/70 rounded-none relative z-10">
            <span className="text-[10px] uppercase tracking-[0.35em] text-accent font-semibold block mb-4">
              Design philosophy
            </span>
            <p className="text-xl font-serif font-medium tracking-wide text-base-content leading-snug">
              Luxury should feel quiet, balanced, and beautifully considered.
            </p>
            <p className="mt-5 text-xs sm:text-sm leading-relaxed text-base-content/70 font-light tracking-wide">
              From texture to tone, each detail is selected to deliver a premium
              sensorial ritual that supports beauty, calm, and lasting
              refinement.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}