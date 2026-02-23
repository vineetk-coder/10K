"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartOpen }) => {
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
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass py-3" : "bg-transparent py-5"
        }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="text-xl font-semibold tracking-tight">
          Sony <span className="text-white/40 font-normal ml-1">WH-1000XM6</span>
        </div>

        {/* Center: Nav Links */}
        <div className="hidden md:flex items-center space-x-8">
          {["Overview", "Technology", "Noise Cancelling", "Specs"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-sm font-medium text-white/60 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right: Cart & Buy */}
        <div className="flex items-center space-x-6">
          <button
            onClick={onCartOpen}
            className="relative p-2 hover:bg-white/5 rounded-full transition-colors group"
          >
            <ShoppingBag size={20} className="text-white/60 group-hover:text-accent-cyan transition-colors" />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-4 h-4 bg-accent-blue text-[10px] font-bold flex items-center justify-center rounded-full text-white"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
          <a
            href="#buy"
            className="accent-border-gradient px-5 py-2 rounded-full text-sm font-medium hover:scale-105 transition-transform"
          >
            Buy Now
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
