"use client";

import { motion } from "framer-motion";

export function QuranVerse() {
  return (
    <section className="relative py-24 px-4 overflow-hidden flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="max-w-3xl mx-auto text-center z-10 glass-card p-8 md:p-12 rounded-2xl relative"
      >
        {/* Subtle decorative corners */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold-accent/40" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-accent/40" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold-accent/40" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold-accent/40" />

        {/* Islamic Ornament Icon */}
        <div className="text-gold-primary font-display text-2xl mb-8 opacity-75">❦</div>

        {/* Arabic Verse */}
        <p className="font-display text-2xl md:text-3xl lg:text-4xl text-gold-highlight leading-loose mb-8 tracking-wide dir-rtl font-semibold">
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </p>

        {/* English Translation */}
        <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed tracking-wider max-w-2xl mx-auto italic">
          &ldquo;And among His signs is that He created for you mates from among yourselves that you may find tranquility in them, and He placed between you affection and mercy.&rdquo;
        </p>

        {/* Verse Reference */}
        <span className="font-display text-xs text-gold-accent uppercase tracking-widest block mt-6 font-semibold">
          Surah Ar-Rum &bull; 30:21
        </span>
      </motion.div>
    </section>
  );
}

export default QuranVerse;
