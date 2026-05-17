import React from "react";

export default function Footer() {
  // Dynamic current year generator for automatic deployment updates
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0a0a0b] text-[#f9f6f1] border-t border-white/5 transition-colors duration-300">
      
      {/* Top Core Branding and Structural Layout Link Column Grid */}
      <div className="mx-auto max-w-7xl p-2 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Core Brand Narrative Section */}
        <div className="space-y-4">
          <h5 className="font-serif text-2xl font-semibold tracking-wider text-[#f9f6f1] uppercase">
            Luxe Glow
          </h5>
          <p className="text-xs sm:text-sm leading-relaxed text-gray-400 font-light tracking-wide max-w-xs">
            Crafting quiet luxury rituals and cinematic beauty moments designed to elevate your daily self-care experience.
          </p>
        </div>

        {/* Column 1: Services Directory Navigation */}
        <div className="flex flex-col space-y-4">
          <h6 className="text-[11px] font-sans font-bold tracking-[0.25em] text-[#d4af37] uppercase">
            Services
          </h6>
          <nav className="flex flex-col space-y-2.5 text-xs sm:text-sm font-light text-gray-400 tracking-wide">
            <a href="#services" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer w-fit">Beauty Consultations</a>
            <a href="#services" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer w-fit">Luxury Glow Rituals</a>
            <a href="#services" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer w-fit">Refined Hair Styling</a>
            <a href="#services" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer w-fit">Advanced Skin Therapy</a>
          </nav>
        </div>

        {/* Column 2: Structural Navigation Journey */}
        <div className="flex flex-col space-y-4">
          <h6 className="text-[11px] font-sans font-bold tracking-[0.25em] text-[#d4af37] uppercase">
            Company
          </h6>
          <nav className="flex flex-col space-y-2.5 text-xs sm:text-sm font-light text-gray-400 tracking-wide">
            <a href="#story" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer w-fit">Our Story</a>
            <a href="#collection" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer w-fit">The Collections</a>
            <a href="#testimonials" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer w-fit">Audience Reviews</a>
            <a href="#gallery" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer w-fit">Studio Gallery</a>
          </nav>
        </div>

        {/* Column 3: Legal Compliance Mapping */}
        <div className="flex flex-col space-y-4">
          <h6 className="text-[11px] font-sans font-bold tracking-[0.25em] text-[#d4af37] uppercase">
            Legal
          </h6>
          <nav className="flex flex-col space-y-2.5 text-xs sm:text-sm font-light text-gray-400 tracking-wide">
            <a className="hover:text-accent transition-colors duration-300 cursor-pointer w-fit">Terms of Use</a>
            <a className="hover:text-accent transition-colors duration-300 whitespace-nowrap cursor-pointer w-fit">Privacy Policy</a>
            <a className="hover:text-accent transition-colors duration-300 whitespace-nowrap cursor-pointer w-fit">Cookie Guidelines</a>
          </nav>
        </div>

      </div>

      {/* Bottom Technical Section: Copyright Notice and Custom Raw SVG Actions */}
      <div className="border-t border-white/5 bg-black/40">
        <div className="mx-auto max-w-7xl py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Dynamic Copyright Statement Text Area */}
          <span className="text-[11px] font-light tracking-widest text-gray-500 uppercase text-center sm:text-left">
            © {currentYear} Luxe Glow Studio. All Rights Reserved.
          </span>

          {/* Social Platforms Built-in Raw SVG Custom Vectors */}
          <div className="flex items-center gap-5 text-gray-400">
            {/* Custom Embedded Facebook Asset Vector */}
            <a aria-label="Facebook" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            
            {/* Custom Embedded Instagram Asset Vector */}
            <a aria-label="Instagram" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">
              <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>

            {/* Custom Embedded Twitter/X Asset Vector */}
            <a aria-label="Twitter" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Custom Embedded LinkedIn Asset Vector */}
            <a aria-label="LinkedIn" className="hover:text-[#d4af37] transition-colors duration-300 cursor-pointer">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>

        </div>
      </div>

    </footer>
  );
}