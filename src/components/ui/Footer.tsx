"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="relative py-16 px-4 border-t border-gold-accent/10">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        {/* Message */}
        <p className="font-sans text-xs md:text-sm text-text-muted tracking-wider leading-relaxed">
          We look forward to celebrating this memorable occasion with your esteemed presence.
        </p>

        {/* Animated Heart Signature */}
        <div className="flex items-center justify-center gap-3 font-display text-xl md:text-2xl text-gold-highlight font-medium tracking-wide gold-text-glow">
          <span>Adan</span>
          
          {/* Pulsing Heart Animation */}
          <motion.span
            animate={{
              scale: [1, 1.22, 1, 1.18, 1],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-block text-gold-primary text-base md:text-lg"
          >
            ♥
          </motion.span>

          <span>Furqan</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;