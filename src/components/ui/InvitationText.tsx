"use client";

import { motion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const lineVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

export function InvitationText() {
  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-2xl mx-auto text-center z-10 relative"
      >
        {/* Top ornament */}
        <motion.div
          variants={lineVariants}
          className="flex items-center justify-center mb-10"
        >
          <div className="h-[0.5px] w-16 bg-gradient-to-r from-transparent to-gold-accent/40" />
          <span className="mx-4 font-display text-gold-primary text-sm tracking-[0.4em] opacity-70">
            ✦
          </span>
          <div className="h-[0.5px] w-16 bg-gradient-to-l from-transparent to-gold-accent/40" />
        </motion.div>

        {/* Formal invitation lines */}
        <motion.p
          variants={lineVariants}
          className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] text-text-muted leading-relaxed mb-4"
        >
          Together with their families
        </motion.p>

        <motion.h2
          variants={lineVariants}
          className="font-display text-3xl md:text-4xl lg:text-5xl text-gold-highlight font-bold tracking-wide mb-2 gold-text-glow"
        >
          Adan Asim
        </motion.h2>

        <motion.span
          variants={lineVariants}
          className="font-display text-lg md:text-xl text-gold-accent/80 italic block mb-2"
        >
          &amp;
        </motion.span>

        <motion.h2
          variants={lineVariants}
          className="font-display text-3xl md:text-4xl lg:text-5xl text-gold-highlight font-bold tracking-wide mb-8 gold-text-glow"
        >
          Furqan Ahmed Khan
        </motion.h2>

        <motion.p
          variants={lineVariants}
          className="font-sans text-xs md:text-sm uppercase tracking-[0.25em] text-text-muted leading-loose mb-6"
        >
          Request the honour of your presence
          <br />
          at the celebration of their
        </motion.p>

        <motion.h3
          variants={lineVariants}
          className="font-display text-2xl md:text-3xl text-gold-primary tracking-[0.2em] uppercase font-semibold mb-10"
        >
          Shalima Ceremony
        </motion.h3>

        {/* Bottom ornament */}
        <motion.div
          variants={lineVariants}
          className="flex items-center justify-center mt-6"
        >
          <div className="h-[0.5px] w-16 bg-gradient-to-r from-transparent to-gold-accent/40" />
          <span className="mx-4 font-display text-gold-primary text-sm tracking-[0.4em] opacity-70">
            ❁
          </span>
          <div className="h-[0.5px] w-16 bg-gradient-to-l from-transparent to-gold-accent/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default InvitationText;
