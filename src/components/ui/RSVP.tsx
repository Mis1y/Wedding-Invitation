"use client";

import { motion } from "framer-motion";
import { PhoneIcon } from "@/components/icons";

interface ContactCardProps {
  name: string;
  phone: string;
  tel: string;
  delay?: number;
}

function ContactCard({ name, phone, tel, delay = 0 }: ContactCardProps) {
  return (
    <motion.a
      href={tel}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className="glass-card glass-card-hover rounded-2xl p-8 md:p-10 relative group flex-1 min-w-[260px] block text-center no-underline"
    >
      <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-gold-accent/25" />
      <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-gold-accent/25" />
      <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-gold-accent/25" />
      <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-gold-accent/25" />

      <div className="w-14 h-14 mx-auto mb-6 rounded-full border border-gold-primary/30 flex items-center justify-center transition-all duration-400 group-hover:border-gold-primary/60 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.1)]">
        <PhoneIcon className="w-5 h-5 text-gold-primary" strokeWidth={1.5} />
      </div>

      <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-gold-accent block mb-3">
        Contact
      </span>

      <h3 className="font-display text-2xl md:text-3xl text-gold-highlight font-bold tracking-wide mb-4 gold-text-glow">
        {name}
      </h3>

      <span className="font-sans text-sm md:text-base text-foreground tracking-wider block mb-6">
        {phone}
      </span>

      <span className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-accent/20 via-gold-primary/25 to-gold-accent/20 border border-gold-primary/30 text-gold-highlight font-sans text-[10px] md:text-xs uppercase tracking-[0.25em] transition-all duration-400 group-hover:border-gold-primary/60">
        <PhoneIcon className="w-3 h-3" strokeWidth={1.5} />
        Tap to Call
      </span>
    </motion.a>
  );
}

export function RSVP() {
  return (
    <section id="rsvp" className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-3xl mx-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold-accent block mb-3">
            Kindly Respond
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-gold-highlight font-bold tracking-wide gold-text-glow mb-4">
            RSVP
          </h2>
          <p className="font-sans text-xs md:text-sm text-text-muted tracking-wider max-w-md mx-auto">
            We would be honoured by your presence. Please contact us directly
            to confirm your attendance.
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-[0.5px] w-12 bg-gradient-to-r from-transparent to-gold-accent/50" />
            <span className="font-display text-gold-primary text-xs tracking-[0.3em]">
              ✦
            </span>
            <div className="h-[0.5px] w-12 bg-gradient-to-l from-transparent to-gold-accent/50" />
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-6 md:gap-8">
          <ContactCard
            name="Arham Khan"
            phone="0307-1099328"
            tel="tel:+923071099328"
            delay={0}
          />
          <ContactCard
            name="Burhan Khan"
            phone="0344-8188930"
            tel="tel:+923448188930"
            delay={0.12}
          />
        </div>
      </div>
    </section>
  );
}

export default RSVP;
