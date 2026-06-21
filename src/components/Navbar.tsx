"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b border-white/5 ${
        scrolled
          ? "bg-[#080808]/70 backdrop-blur-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="text-xl font-playfair tracking-widest text-white uppercase cursor-pointer">
          Ferrari
        </div>
        
        <div className="hidden md:flex gap-8">
          {["Models", "Universe", "Store", "Racing"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs uppercase tracking-widest font-inter text-white/70 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <button className="text-xs uppercase tracking-widest font-inter text-white border border-white/20 px-6 py-2 rounded hover:bg-white hover:text-black transition-colors">
          Menu
        </button>
      </div>
    </motion.nav>
  );
}
