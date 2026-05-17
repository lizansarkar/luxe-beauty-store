import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  // Local state for form submission handling
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Appointment Request Submitted:", formData);
  };

  return (
    <section
      id="contact"
      className="mx-auto px-4 py-20 md:px-8 lg:px-16 text-base-content transition-colors duration-300 bg-white dark:bg-[#1d232a] dark:text-white"
    >
      {/* Split Grid Layout: Left Info Block & Right Booking Form */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-stretch max-w-7xl p-2 mx-auto">
        
        {/* Left Column: Direct Contact Information */}
        <motion.div
          className="space-y-8 flex flex-col justify-between py-2"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        >
          <div className="space-y-5">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#d4af37] font-semibold block">
              Get In Touch
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-wide text-[#1b1b1d] leading-tight dark:text-white">
              Visit Us or Book an Appointment
            </h2>
            <div className="w-12 h-[2px] bg-[#d4af37] mt-2" />
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-gray-600 font-light tracking-wide pt-2">
              We'd love to welcome you to Aurélia. Drop by for a consultation or
              book your appointment online — your journey to looking and feeling
              amazing starts here.
            </p>
          </div>

          {/* Contact Meta Cards Group */}
          <div className="space-y-6 pt-4">
            {/* Location Data Row */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 border border-black/5 bg-black/5 flex items-center justify-center text-[#d4af37] shrink-0">
                <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div className="space-y-0.5">
                <h4 className="text-[11px] font-sans font-bold tracking-wider text-[#1b1b1d] uppercase">Location</h4>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">42 Luxe Avenue, Midtown<br />New York, NY 10018</p>
              </div>
            </div>

            {/* Phone Data Row */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 border border-black/5 bg-black/5 flex items-center justify-center text-[#d4af37] shrink-0">
                <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.622s.493-1.17 1.442-1.442a12.03 12.03 0 015.172 3.018l-.946.946c-.34.34-.413.86-.184 1.282.48.887 1.085 1.704 1.794 2.414a16.546 16.546 0 002.414 1.794c.422.229.942.156 1.282-.184l.946-.946a12.03 12.03 0 013.018 5.172c-.272.949-1.442 1.442-1.442 1.442a9.75 9.75 0 01-11.24-11.24z" />
                </svg>
              </div>
              <div className="space-y-0.5">
                <h4 className="text-[11px] font-sans font-bold tracking-wider text-[#1b1b1d] uppercase">Phone</h4>
                <p className="text-xs sm:text-sm text-gray-600 font-light">+1 (212) 555-0198</p>
              </div>
            </div>

            {/* Email Data Row */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 border border-black/5 bg-black/5 flex items-center justify-center text-[#d4af37] shrink-0">
                <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div className="space-y-0.5">
                <h4 className="text-[11px] font-sans font-bold tracking-wider text-[#1b1b1d] uppercase">Email</h4>
                <p className="text-xs sm:text-sm text-gray-600 font-light">hello@luxebeauty.com</p>
              </div>
            </div>
          </div>

          {/* Opening Hours Schedule Segment */}
          <div className="pt-6 border-t border-black/5 max-w-md">
            <h4 className="text-[11px] font-sans font-bold tracking-widest text-[#1b1b1d] uppercase mb-4 dark:text-white dark:text-white">Opening Hours</h4>
            <div className="space-y-2.5 text-xs sm:text-sm font-light text-gray-600">
              <div className="flex justify-between items-center">
                <span>Monday – Friday</span>
                <span className="font-semibold text-[#1b1b1d]">9:00 AM – 8:00 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Saturday</span>
                <span className="font-semibold text-[#1b1b1d]">9:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Sunday</span>
                <span className="font-semibold text-[#1b1b1d]">10:00 AM – 5:00 PM</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interaction Appointment Form Container */}
        <motion.div
          className="bg-secondary/40 border dark:bg-white border-black/5 p-8 md:p-12 flex flex-col justify-center rounded-none"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        >
          <div className="mb-8">
            <h3 className="font-serif text-2xl md:text-3xl font-medium tracking-wide text-[#1b1b1d]">
              Book an Appointment
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 font-light tracking-wide mt-1">
              Fill out the form below and we'll confirm your booking shortly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* First Name & Last Name Inputs (Responsive Row) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold tracking-wider text-[#1b1b1d] uppercase block">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Your first name"
                  className="w-full bg-base-100 border border-black/10 px-4 py-3 text-xs sm:text-sm text-[#1b1b1d] placeholder:text-gray-400 focus:border-[#d4af37] focus:outline-none transition-colors duration-300 rounded-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold tracking-wider text-[#1b1b1d] uppercase block">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Your last name"
                  className="w-full bg-base-100 border border-black/10 px-4 py-3 text-xs sm:text-sm text-[#1b1b1d] placeholder:text-gray-400 focus:border-[#d4af37] focus:outline-none transition-colors duration-300 rounded-none"
                />
              </div>
            </div>

            {/* Email & Phone Inputs (Responsive Row) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold tracking-wider text-[#1b1b1d] uppercase block">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full bg-base-100 border border-black/10 px-4 py-3 text-xs sm:text-sm text-[#1b1b1d] placeholder:text-gray-400 focus:border-[#d4af37] focus:outline-none transition-colors duration-300 rounded-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold tracking-wider text-[#1b1b1d] uppercase block">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (xxx) xxx-xxxx"
                  className="w-full bg-base-100 border border-black/10 px-4 py-3 text-xs sm:text-sm text-[#1b1b1d] placeholder:text-gray-400 focus:border-[#d4af37] focus:outline-none transition-colors duration-300 rounded-none"
                />
              </div>
            </div>

            {/* Service Custom Dropdown Select */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold tracking-wider text-[#1b1b1d] uppercase block">
                Service *
              </label>
              <select
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-base-100 border border-black/10 px-4 py-3 text-xs sm:text-sm text-[#1b1b1d] focus:border-[#d4af37] focus:outline-none transition-colors duration-300 rounded-none appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%231b1b1d' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='m6 9 6 6 6-6'/></svg>")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 16px center",
                  backgroundSize: "16px",
                }}
              >
                <option value="" disabled>Select a service</option>
                <option value="hair-styling">Hair Styling</option>
                <option value="hair-coloring">Hair Coloring</option>
                <option value="beard-grooming">Beard Grooming</option>
                <option value="facial-treatments">Facial Treatments</option>
                <option value="nail-artistry">Nail Artistry</option>
                <option value="bridal-packages">Bridal Packages</option>
              </select>
            </div>

            {/* Textarea Message Field */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold tracking-wider text-[#1b1b1d] uppercase block">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about what you're looking for..."
                className="w-full bg-base-100 border border-black/10 px-4 py-3 text-xs sm:text-sm text-[#1b1b1d] placeholder:text-gray-400 focus:border-[#d4af37] focus:outline-none transition-colors duration-300 rounded-none resize-none"
              />
            </div>

            {/* Luxury Primary Gold Action Trigger Button */}
            <button
              type="submit"
              className="w-full py-4 bg-[#d4af37] hover:bg-[#bfa032] text-white font-bold text-xs uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer rounded-none border-none mt-4 shadow-sm"
            >
              Request Appointment
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}