"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 pb-16 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        className="max-w-4xl mx-auto flex flex-col items-center z-10"
      >
        {/* Bismillah */}
        <span className="font-display text-gold-primary text-xl md:text-2xl tracking-[0.2em] mb-8 block select-none">
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ
        </span>

        {/* Host Intro */}
        <p className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] text-text-muted max-w-lg leading-relaxed mb-6">
          Mr. &amp; Mrs. Asim Khan cordially invite you to grace the auspicious
        </p>

        {/* Title */}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.1em] text-gold-highlight gold-text-glow mt-2 mb-3">
          Shalima Ceremony
        </h1>
        
        {/* Subtitle */}
        <span className="font-sans text-xs md:text-sm uppercase tracking-[0.4em] text-gold-accent block mb-12">
          A Celebration of Barat &amp; Walima
        </span>

        {/* Delicate Gold Filigree Divider */}
        <div className="flex items-center justify-center w-full max-w-xs my-6 select-none opacity-80">
          <div className="h-[0.5px] flex-1 bg-gradient-to-r from-transparent to-gold-accent/50" />
          <div className="mx-4 text-gold-primary font-display text-lg">✦ ❁ ✦</div>
          <div className="h-[0.5px] flex-1 bg-gradient-to-l from-transparent to-gold-accent/50" />
        </div>

        {/* Couple Names */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6">
          <span className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gold-highlight tracking-wide">
            Adan Asim
          </span>
          <span className="font-display text-xl md:text-2xl text-gold-accent font-light italic my-1 md:my-0">
            with
          </span>
          <span className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gold-highlight tracking-wide">
            Furqan Ahmed Khan
          </span>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
