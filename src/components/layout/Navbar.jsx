import React, { useState, useEffect } from "react";
import { Menu, X, Phone, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../shared/Logo";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll position to adjust navbar height and dynamic backgrounds
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // One-page scrolling logic to detect which section is active on screen
  useEffect(() => {
    const handleIntersection = () => {
      const sections = ["home", "shop", "about", "blog", "contact"];
      const scrollPosition = window.scrollY + 150; // Offset configuration for section bounds

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleIntersection);
    return () => window.removeEventListener("scroll", handleIntersection);
  }, []);

  // Refined Brand Verified Navigation Paths Mapping
  const navLinks = [
    { name: "Home", targetId: "home" },
    {name: "Product", targetId: "products" },
    { name: "Services", targetId: "services" },
    { name: "Our Story", targetId: "story" },
    { name: "Gallery", targetId: "gallery" },
    { name: "Contact", targetId: "contact" },
  ];

  // Fluid scroll physics handler linking navigation anchors
  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "py-3 bg-[#1b1b1d]/90 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex justify-between items-center h-16">
          
          {/* Left Block: Luxury Logo Identity */}
          <div className="flex-shrink-0">
            <a
              href="#home"
              onClick={(e) => handleScrollToSection(e, "home")}
              className="group flex items-center gap-2 cursor-pointer"
            >
              <Logo></Logo>
            </a>
          </div>

          {/* Desktop Middle Navigation Panel */}
          <div className="hidden lg:flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-2 py-1.5 rounded-none shadow-sm">
            {navLinks.map((link) => (
              <a
                key={link.targetId}
                href={`#${link.targetId}`}
                onClick={(e) => handleScrollToSection(e, link.targetId)}
                className={`text-xs uppercase font-bold tracking-widest transition-all duration-300 px-5 py-2.5 rounded-none cursor-pointer ${
                  activeSection === link.targetId
                    ? "bg-[#d4af37] text-[#1b1b1d]"
                    : "text-gray-300 hover:text-[#d4af37]"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Right Actions Interface */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* Elegant Golden Cart Counter Trigger */}
            <button className="p-2 text-[#f9f6f1] hover:text-[#d4af37] bg-white/5 hover:bg-white/10 border border-white/5 transition-all relative cursor-pointer rounded-none">
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="absolute -top-1.5 -right-1.5 bg-[#d4af37] text-[#1b1b1d] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm font-sans">
                0
              </span>
            </button>

            {/* Premium Dynamic Action Button */}
            <a
              href="#contact"
              onClick={(e) => handleScrollToSection(e, "contact")}
              className="group relative flex items-center gap-2 px-6 py-3.5 bg-[#d4af37] text-[#1b1b1d] rounded-none font-bold text-xs uppercase tracking-widest overflow-hidden transition-all shadow-md cursor-pointer"
            >
              <Phone size={13} className="relative z-10" />
              <span className="relative z-10">Book Ritual</span>
            </a>
          </div>

          {/* Responsive Mobile Layout Action Interceptors */}
          <div className="lg:hidden flex items-center gap-3">
            {/* Mobile Adaptive Cart Indicator */}
            <button className="p-2 text-[#f9f6f1] relative cursor-pointer bg-white/5 border border-white/5 rounded-none">
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="absolute -top-1.5 -right-1.5 bg-[#d4af37] text-[#1b1b1d] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-sans">
                0
              </span>
            </button>
            {/* Modern Fluid Mobile Trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#f9f6f1] hover:text-[#d4af37] p-2 cursor-pointer bg-white/5 border border-white/5 transition-colors rounded-none"
            >
              {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>

        </div>
      </div>

      {/* Advanced Glass-morphism Modern Dropdown Overlay System */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
            className="lg:hidden absolute top-[73px] left-0 w-full bg-[#1b1b1d]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl overflow-hidden z-40"
          >
            {/* Navigation Anchor Links Container */}
            <div className="px-5 pt-4 pb-6 flex flex-col space-y-1">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.targetId}
                  href={`#${link.targetId}`}
                  onClick={(e) => handleScrollToSection(e, link.targetId)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className={`text-xs font-bold uppercase tracking-[0.2em] px-5 py-4 rounded-none transition-all cursor-pointer flex items-center justify-between ${
                    activeSection === link.targetId
                      ? "bg-[#d4af37] text-[#1b1b1d]"
                      : "text-gray-300 hover:bg-white/5 hover:text-[#d4af37]"
                  }`}
                >
                  <span>{link.name}</span>
                  {activeSection === link.targetId && (
                    <span className="w-1.5 h-1.5 bg-[#1b1b1d] rounded-full" />
                  )}
                </motion.a>
              ))}
              
              {/* Contextual Secondary Mobile Booking Action Block */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 + 0.1 }}
                className="pt-4"
              >
                <a
                  href="#contact"
                  onClick={(e) => handleScrollToSection(e, "contact")}
                  className="block text-center py-4 bg-[#d4af37] text-[#1b1b1d] font-bold text-xs uppercase tracking-widest cursor-pointer shadow-lg rounded-none transition-transform active:scale-98"
                >
                  Book Appointment
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;