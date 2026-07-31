"use client";

import { motion } from "framer-motion";

const HOSTS = [
  "Asim Khan",
  "Fawad Khan",
  "Arham Khan",
  "Burhan Khan",
] as const;

export function Hosts() {
  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold-accent block mb-3">
            With Gratitude
          </span>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl text-gold-highlight font-bold tracking-wide gold-text-glow">
            Hosted By: Mr. &amp; Mrs. Asim Khan
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-[0.5px] w-12 bg-gradient-to-r from-transparent to-gold-accent/50" />
            <span className="font-display text-gold-primary text-xs tracking-[0.3em]">
              ❁
            </span>
            <div className="h-[0.5px] w-12 bg-gradient-to-l from-transparent to-gold-accent/50" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="glass-card rounded-2xl p-10 md:p-14 relative"
        >
          <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-gold-accent/25" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-gold-accent/25" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-gold-accent/25" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-gold-accent/25" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
            {HOSTS.map((name, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
                className="text-center"
              >
                <span className="font-display text-xl md:text-2xl text-gold-highlight tracking-wide font-bold block">
                  {name}
                </span>
                <div className="mt-4 mx-auto w-8 h-[0.5px] bg-gold-accent/30" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hosts;
