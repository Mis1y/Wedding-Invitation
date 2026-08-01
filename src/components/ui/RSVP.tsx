"use client";

import { motion } from "framer-motion";
import { PhoneIcon } from "@/components/icons";

export function RSVP() {
  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-xl mx-auto z-10 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-10 space-y-2"
        >
          <span className="font-sans text-xs md:text-sm text-text-muted tracking-[0.2em] block uppercase font-light">
            We would be honoured by your presence.
          </span>

          <h2 className="font-display text-4xl md:text-5xl text-gold-highlight font-bold tracking-[0.25em] gold-text-glow pt-1">
            RSVP
          </h2>

          <div className="flex items-center justify-center gap-3 pt-3">
            <div className="h-[0.5px] w-12 bg-gradient-to-r from-transparent to-gold-accent/50" />
            <span className="font-display text-gold-primary text-xs tracking-[0.3em]">
              ✦
            </span>
            <div className="h-[0.5px] w-12 bg-gradient-to-l from-transparent to-gold-accent/50" />
          </div>
        </motion.div>

        {/* Minimal Luxury RSVP Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="glass-card glass-card-hover rounded-2xl p-8 md:p-12 text-center relative max-w-md mx-auto border border-gold-accent/20 bg-background/40 backdrop-blur-md shadow-2xl group"
        >
          {/* Subtle Corner Filigree */}
          <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold-accent/40 rounded-tl-sm transition-colors duration-300 group-hover:border-gold-primary" />
          <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-accent/40 rounded-tr-sm transition-colors duration-300 group-hover:border-gold-primary" />
          <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold-accent/40 rounded-bl-sm transition-colors duration-300 group-hover:border-gold-primary" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold-accent/40 rounded-br-sm transition-colors duration-300 group-hover:border-gold-primary" />

          {/* Host Contact Details */}
          <div className="space-y-3 mb-8">
            <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.35em] text-gold-accent font-medium block">
              For Queries &amp; Wishes
            </span>
            <h3 className="font-display text-2xl md:text-3xl text-gold-highlight font-bold tracking-wide gold-text-glow">
              Arham Khan
            </h3>
            <p className="font-sans text-xs md:text-sm text-text-muted tracking-[0.2em] pt-1">
              +92 307 1099328
            </p>
          </div>

          {/* Premium Call Button */}
          <a
            href="tel:03071099328"
            className="group/btn inline-flex items-center justify-center gap-3 w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-gold-accent/20 via-gold-primary/30 to-gold-accent/20 border border-gold-primary/40 text-gold-highlight font-sans text-xs uppercase tracking-[0.3em] transition-all duration-500 hover:border-gold-primary/80 hover:shadow-[0_0_25px_rgba(212,175,55,0.2)] hover:bg-gold-primary/20"
          >
            <PhoneIcon
              className="w-3.5 h-3.5 text-gold-primary transition-transform duration-300 group-hover/btn:scale-110"
              strokeWidth={1.5}
            />
            <span>Contact Host</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default RSVP;