"use client";

import { motion } from "framer-motion";

export function RSVP() {
  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-2xl mx-auto z-10 relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-10"
        >
          {/* Subtitle first */}
          <span className="font-sans text-xs md:text-sm text-text-muted tracking-wider block mb-3">
            We would be honoured by your presence.
          </span>

          {/* Main Title */}
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-gold-highlight font-bold tracking-widest gold-text-glow">
            RSVP
          </h2>

          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-[0.5px] w-12 bg-gradient-to-r from-transparent to-gold-accent/50" />
            <span className="font-display text-gold-primary text-xs tracking-[0.3em]">
              ✦
            </span>
            <div className="h-[0.5px] w-12 bg-gradient-to-l from-transparent to-gold-accent/50" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default RSVP;