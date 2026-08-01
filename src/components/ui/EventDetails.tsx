"use client";

import { motion } from "framer-motion";
import { MapPinIcon, ClockIcon, CalendarIcon } from "@/components/icons";
import { AddToCalendar } from "@/components/ui/AddToCalendar";

const MAPS_URL =
  "https://maps.google.com/?q=Viva+La+Vida+Garrison+Lahore";

export function EventDetails() {
  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-3xl mx-auto z-10 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold-accent block mb-3">
            Join Us
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-gold-highlight font-bold tracking-wide gold-text-glow mb-4">
            Event Details
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-[0.5px] w-12 bg-gradient-to-r from-transparent to-gold-accent/50" />
            <span className="font-display text-gold-primary text-xs tracking-[0.3em]">
              ✦
            </span>
            <div className="h-[0.5px] w-12 bg-gradient-to-l from-transparent to-gold-accent/50" />
          </div>
        </motion.div>

        {/* Combined Shalima Event Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass-card glass-card-hover rounded-2xl p-8 md:p-12 relative group"
        >
          {/* Decorative corners */}
          <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-gold-accent/30 rounded-tl-sm transition-colors duration-400 group-hover:border-gold-accent/60" />
          <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-gold-accent/30 rounded-tr-sm transition-colors duration-400 group-hover:border-gold-accent/60" />
          <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-gold-accent/30 rounded-bl-sm transition-colors duration-400 group-hover:border-gold-accent/60" />
          <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-gold-accent/30 rounded-br-sm transition-colors duration-400 group-hover:border-gold-accent/60" />

          {/* Refined Badge */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-primary animate-pulse" />
            <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-gold-accent font-medium">
              A Union of Hearts
            </span>
          </div>

          <h3 className="font-display text-3xl md:text-4xl text-gold-highlight font-bold tracking-wide mb-6 gold-text-glow">
            Shalima Ceremony
          </h3>

          <div className="w-16 h-[0.5px] bg-gradient-to-r from-gold-accent/50 to-transparent mb-8" />

          <div className="flex flex-col gap-5 mb-10">
            <div className="flex items-start gap-3">
              <CalendarIcon
                className="w-4 h-4 text-gold-primary mt-0.5 flex-shrink-0"
                strokeWidth={1.5}
              />
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.15em] text-text-muted block mb-0.5">
                  Date
                </span>
                <span className="font-display text-sm md:text-base text-foreground tracking-wide">
                  Thursday, 7 January 2027
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ClockIcon
                className="w-4 h-4 text-gold-primary mt-0.5 flex-shrink-0"
                strokeWidth={1.5}
              />
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.15em] text-text-muted block mb-0.5">
                  Timeline
                </span>
                <span className="font-display text-sm md:text-base text-foreground tracking-wide block">
                  Reception of Barat: 7:00 PM
                </span>
                <span className="font-display text-sm md:text-base text-foreground tracking-wide block mt-1">
                  Dinner: 8:00 PM
                </span>
                <span className="font-serif text-base md:text-lg text-gold-accent block mt-2">
                  إِنْ شَاءَ ٱللَّٰهُ
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPinIcon
                className="w-4 h-4 text-gold-primary mt-0.5 flex-shrink-0"
                strokeWidth={1.5}
              />
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.15em] text-text-muted block mb-0.5">
                  Venue
                </span>
                <span className="font-display text-sm md:text-base text-foreground tracking-wide">
                  Viva La Vida, Garrison, Hall 5
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold-accent/25 via-gold-primary/30 to-gold-accent/25 border border-gold-primary/40 text-gold-highlight font-sans text-xs uppercase tracking-[0.3em] transition-all duration-500 hover:border-gold-primary/70 hover:shadow-[0_0_30px_rgba(212,175,55,0.12)]"
            >
              <MapPinIcon
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:scale-110"
                strokeWidth={1.5}
              />
              View Location
            </a>
            <AddToCalendar />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default EventDetails;