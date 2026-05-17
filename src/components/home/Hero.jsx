import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ইমেজের মতো টেক্সট এবং বাটনগুলোর স্লিক রিভিল অ্যানিমেশন
      gsap.from(".hero-reveal", {
        opacity: 0,
        y: 35,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.2,
      });
    }, heroRef);

    // ব্যাকগ্রাউন্ডের জন্য স্মুথ স্ক্রোল প্যারালাক্স ইফেক্ট
    const handleScroll = () => {
      const offset = window.scrollY;
      gsap.to(".hero-bg-parallax", {
        y: offset * 0.25,
        ease: "none",
        overwrite: "auto",
        duration: 0.1,
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      ctx.revert();
    };
  }, []);

  // ওয়ান-পেজ সেকশন স্ক্রোল হ্যান্ডলার
  const handleScrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#03373D]"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          className="hero-bg-parallax w-full h-[125%] object-cover absolute top-0 scale-105"
          src="https://www.shutterstock.com/image-photo/beautiful-young-woman-wearing-stylish-600nw-2633726587.jpg"
          alt="Premium Luxury beauty Background"
        />
        <div className="absolute inset-0 bg-black/55 backdrop-brightness-75" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#03373D]/40" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
        
        <p className="hero-reveal text-[11px] sm:text-xs font-bold uppercase tracking-[0.4em] text-accent mb-5 dark:text-[#d4af37]">
          Premium Luxury Beauty House
        </p>
        
        <h1 className="hero-reveal font-serif text-5xl sm:text-7xl md:text-8xl tracking-wide leading-[1.1] mb-6 max-w-4xl text-secondary dark:text-white">
          Luxury Beauty Redefined
        </h1>
        
        <p className="hero-reveal max-w-2xl text-xs sm:text-sm md:text-base text-gray-300/90 tracking-wide font-light leading-relaxed max-w-xl mb-10">
          Experience the art of grooming and styling in an atmosphere of refined luxury. 
          Your transformation begins here with our curated beauty essentials.
        </p>
        
        <div className="hero-reveal flex flex-row gap-4 items-center justify-center w-full sm:w-auto">
          {/* বুক অ্যাপয়েন্টমেন্ট / শপ বাটন */}
          <button
            onClick={() => handleScrollToSection("shop")}
            className="px-6 sm:px-8 py-3.5 bg-accent text-secondary dark:bg-[#d4af37] font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] transition-all hover:bg-accent/90 hover:scale-[1.02] active:scale-98 shadow-lg cursor-pointer rounded-none dark:hover:bg-[#d4af37]/90 dark:text-white"
          >
            Book Appointment
          </button>

          {/* আওয়ার সার্ভিসেস / আওয়ার স্টোরি বাটন */}
          <button
            onClick={() => handleScrollToSection("about")}
            className="px-6 sm:px-8 py-3.5 bg-transparent text-white border border-white/40 font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] transition-all hover:bg-white hover:text-[#03373D] hover:border-white hover:scale-[1.02] active:scale-98 cursor-pointer rounded-none"
          >
            Our Services
          </button>
        </div>

      </div>

    </section>
  );
}