"use client";

import { motion } from "framer-motion";
import { PhoneIcon } from "@/components/icons";

export function RSVP() {
  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-xl mx-auto z-10 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-10"
        >
          <span className="font-sans text-xs md:text-sm text-text-muted tracking-wider block mb-2">
            We would be honoured by your presence.
          </span>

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

        {/* Contact RSVP Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="glass-card rounded-2xl p-8 md:p-10 text-center relative max-w-md mx-auto"
        >
          {/* Decorative Corner Accents */}
          <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold-accent/30 rounded-tl-sm" />
          <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-accent/30 rounded-tr-sm" />
          <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold-accent/30 rounded-bl-sm" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold-accent/30 rounded-br-sm" />

          <div className="space-y-4 mb-8">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold-accent font-medium block">
              Contact For Attendance
            </span>
            <h3 className="font-display text-2xl md:text-3xl text-gold-highlight font-bold tracking-wide">
              Arham Khan
            </h3>
            <p className="font-mono text-sm md:text-base text-foreground/90 tracking-widest">
              0307 1099328
            </p>
          </div>

          <a
            href="tel:03071099328"
            className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-accent/25 via-gold-primary/30 to-gold-accent/25 border border-gold-primary/40 text-gold-highlight font-sans text-xs uppercase tracking-[0.3em] transition-all duration-500 hover:border-gold-primary/70 hover:shadow-[0_0_30px_rgba(212,175,55,0.12)]"
          >
            <PhoneIcon className="w-4 h-4 text-gold-primary" strokeWidth={1.5} />
            Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default RSVP;