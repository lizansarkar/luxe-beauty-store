import React from "react";
import { motion } from "framer-motion";
import Button from "../shared/Button";

export default function NewsletterSection() {
  // Handle form submission event gracefully
  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Newsletter subscription requested.");
  };

  return (
    <section
      id="newsletter"
      className="mx-auto px-4 pb-24 pt-20 md:px-8 lg:px-16 text-base-content transition-colors duration-300 bg-secondary dark:bg-[#1d232a]"
    >
      <div className="max-w-7xl p-2 mx-auto">
        {/* Smooth Entrance Animation for the Entire Newsletter Container */}
        <motion.div
          className="border border-base-content/10 bg-base-200/40 p-10 md:p-14 shadow-sm rounded-none relative overflow-hidden group"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        >
          {/* Subtle Luxury Gradient Background Ambient Effect */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center relative z-10">
            {/* Left Text Informational Content Block */}
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.35em] text-accent font-semibold block">
                Subscribe
              </span>
              <h2 className="font-serif text-3xl font-medium tracking-wide text-base-content md:text-4xl leading-tight">
                Stay informed about new collections and rituals.
              </h2>
              <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-base-content/70 font-light tracking-wide">
                Receive elegant launch updates and thoughtful seasonal beauty
                stories crafted for modern luxury rituals.
              </p>
            </div>

            {/* Right Layout Subscription Interaction Form */}
            <form
              onSubmit={handleSubscribe}
              className="grid gap-4 sm:grid-cols-[1.7fr_auto] items-center"
            >
              <div className="w-full relative">
                <label className="sr-only" htmlFor="newsletter-email">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  className="w-full bg-base-100 border border-base-content/20 px-6 py-4 text-xs sm:text-sm text-base-content placeholder:text-base-content/40 focus:border-accent focus:outline-none transition-colors duration-300 rounded-none tracking-wide"
                />
              </div>

              {/* Premium Action Custom Trigger Button Component */}
              <Button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 bg-accent font-bold text-xs uppercase tracking-widest cursor-pointer hover:opacity-90 transition-all rounded-none border-none text-primary  dark:text-primary dark:bg-[#d4af37] dark:hover:bg-[#c5a85c]"
              >
                Join the list
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
