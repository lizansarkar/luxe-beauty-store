import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "../shared/SectionTitle";

// Premium High-Quality Verified Luxury Shop Imagery Assets
const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=80",
    tag: "Studio Rituals",
    gridClass: "md:col-span-2 md:row-span-2 h-[500px] md:h-[620px]", // Massive focal point block
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
    tag: "Minimalist Space",
    gridClass: "md:col-span-1 md:row-span-1 h-[240px] md:h-[298px]", // Compact top right block
  },
  {
    id: 3,
    url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiI8GNZkFKbBxbOV3xAW5cDG11OSTZDUAFHhCMyZIbqFViVEDD4b1X11DlAVAUMNJNvAjKG8s30kb3b8eT_2qv6Onen5XlnEy3ifxqMXeDDtaiG4JgY-UEszEqSe4Gw-H1hU8QIbYX3fYs/s1600/Barely-There-Beauty-blog-high-end-beauty-worth-splurge-1.jpg",
    tag: "Artisan Details",
    gridClass: "md:col-span-1 md:row-span-1 h-[240px] md:h-[298px]", // Symmetrical counter-weight block
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=80",
    tag: "Sensory Mood",
    gridClass: "md:col-span-2 md:row-span-1 h-[240px] md:h-[298px]", // Extended wide baseline block
  },
];

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="bg-base-100 text-base-content transition-colors duration-300 py-20"
    >
      <div className="mx-auto max-w-7xl p-2">
        
        {/* Section Heading Component Container */}
        <div className="mb-14">
          <SectionTitle
            eyebrow="Gallery"
            title="Visual moments from the Luxe Glow Studio universe."
            description="A balanced collection of imagery that supports the premium brand mood with soft textures, polished light, and refined composition."
          />
        </div>

        {/* High-End Asymmetric Luxury Grid Layout Structure */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-max items-stretch justify-center">
          {galleryImages.map((item, index) => (
            <motion.div
              key={item.id || index}
              className={`w-full relative border border-base-content/10 overflow-hidden rounded-none cursor-pointer group ${item.gridClass}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 1, 0.5, 1] }}
            >
              
              {/* Media Image Component Asset with Framer Motion Smooth Zoom */}
              <motion.img
                src={item.url}
                alt={`Luxe Gallery Asset ${item.id}`}
                className="h-full w-full object-cover origin-center"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              />

              {/* Sophisticated Luxury Minimal Overlay Panel */}
              <motion.div 
                className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 z-10 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.4 }}
              >
                {/* Text Tag Animation via CSS Transitions linked with Framer states */}
                <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-semibold translate-y-3 group-hover:translate-y-0 transition-transform duration-500 ease-out block">
                  {item.tag}
                </span>
                <p className="font-serif text-sm text-[#f9f6f1] tracking-wider mt-1.5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out delay-75">
                  View Concept
                </p>
              </motion.div>

              {/* Premium Fine Border Frame Overlay Box Line */}
              <div className="absolute inset-4 border border-white/0 group-hover:border-white/10 transition-all duration-700 ease-out pointer-events-none z-20" />

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}