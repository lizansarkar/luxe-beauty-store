import React from "react";

export default function Logo({ className = "h-9" }) {
  return (
    <div className={`flex items-center gap-3.5 select-none ${className}`}>
      {/* Modern High-End Monogram: Fluid L & G Fusion */}
      <svg
        className="h-full w-auto text-[#d4af37] fill-none stroke-current"
        viewBox="0 0 44 44"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Abstract Fluid G/L Curve representing seamless glow */}
        <path d="M12 8 C12 8, 4 14, 4 22 C4 31.9412 12.0588 40 22 40 C31.9412 40 40 31.9412 40 22 C40 14 34 8 26 8" />
        {/* Sharp Clean Luxury 'L' Core Line integration */}
        <path d="M18 6 V28 H30" strokeWidth="1.8" />
        {/* Central Geometric Spark/Diamond representing the inner glow */}
        <path d="M30 16 L33 19 L30 22 L27 19 Z" fill="#d4af37" stroke="none" />
      </svg>

      {/* Typography: Balanced Cinematic Serif Wordmark */}
      <div className="flex flex-col justify-center">
        <span className="font-serif text-lg md:text-xl font-medium tracking-[0.28em] text-[#f9f6f1] leading-none uppercase">
          Luxe Glow
        </span>
        <span className="text-[7.5px] tracking-[0.45em] text-gray-400 font-sans font-bold uppercase mt-1.5 opacity-80">
          Studio & Rituals
        </span>
      </div>
    </div>
  );
}