"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="relative py-16 md:py-24 px-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="max-w-3xl mx-auto text-center z-10 relative"
      >
        <div className="flex items-center justify-center mb-10">
          <div className="h-[0.5px] w-20 bg-gradient-to-r from-transparent to-gold-accent/30" />
          <span className="mx-5 font-display text-gold-primary text-xs tracking-[0.3em]">
            ✦
          </span>
          <div className="h-[0.5px] w-20 bg-gradient-to-l from-transparent to-gold-accent/30" />
        </div>

        <p className="font-display text-base md:text-lg text-gold-highlight/90 tracking-wide leading-relaxed max-w-xl mx-auto mb-10">
          We look forward to celebrating this memorable occasion with your
          esteemed presence.
        </p>

        <span className="font-display text-2xl md:text-3xl text-gold-primary tracking-[0.35em] gold-text-glow block mb-12">
          A • F
        </span>

        <div className="border-t border-white/5 pt-6">
          <p className="font-sans text-[10px] text-text-muted/40 tracking-wider">
            Shalima Ceremony &bull; January 2027
          </p>
        </div>
      </motion.div>
    </footer>
  );
}

export default Footer;
