"use client";

import { motion } from "framer-motion";

export function Hosts() {
  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto z-10 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold-accent block mb-3">
            Cordially Invited By
          </span>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl text-gold-highlight font-bold tracking-wide gold-text-glow">
            Hosted with Gratitude
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-[0.5px] w-12 bg-gradient-to-r from-transparent to-gold-accent/50" />
            <span className="font-display text-gold-primary text-xs tracking-[0.3em]">
              ❁
            </span>
            <div className="h-[0.5px] w-12 bg-gradient-to-l from-transparent to-gold-accent/50" />
          </div>
        </motion.div>

        {/* Parent-Child Symmetry Box */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="glass-card rounded-2xl p-8 md:p-12 relative max-w-2xl mx-auto"
        >
          {/* Decorative Corner Accents */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-gold-accent/25" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-gold-accent/25" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-gold-accent/25" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-gold-accent/25" />

          <div className="grid grid-cols-2 gap-4 md:gap-12 text-center">
            {/* Column 1: Asim Khan & Arham Khan */}
            <div className="space-y-6 border-r border-gold-accent/15 pr-2 md:pr-8">
              <div>
                <span className="font-display text-lg md:text-2xl text-gold-highlight tracking-wide font-bold block whitespace-nowrap">
                  Asim Khan
                </span>
              </div>
              
              <div className="mx-auto w-10 h-[0.5px] bg-gold-accent/30" />

              <div>
                <span className="font-display text-base md:text-xl text-gold-primary tracking-wide font-medium block whitespace-nowrap">
                  Arham Khan
                </span>
              </div>
            </div>

            {/* Column 2: Fawad Khan & Burhan Khan */}
            <div className="space-y-6 pl-2 md:pl-8">
              <div>
                <span className="font-display text-lg md:text-2xl text-gold-highlight tracking-wide font-bold block whitespace-nowrap">
                  Fawad Khan
                </span>
              </div>

              <div className="mx-auto w-10 h-[0.5px] bg-gold-accent/30" />

              <div>
                <span className="font-display text-base md:text-xl text-gold-primary tracking-wide font-medium block whitespace-nowrap">
                  Burhan Khan
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hosts;