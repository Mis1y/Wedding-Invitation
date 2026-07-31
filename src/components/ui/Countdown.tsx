"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): { timeLeft: TimeLeft; isPast: boolean } {
  const targetDate = new Date("2027-01-07T19:00:00+05:00");
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();

  if (diff <= 0) {
    return {
      timeLeft: { days: 0, hours: 0, minutes: 0, seconds: 0 },
      isPast: true,
    };
  }

  return {
    timeLeft: {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    },
    isPast: false,
  };
}

function CountdownDigit({ value, label }: { value: number; label: string }) {
  const prevValueRef = useRef(value);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setIsFlipping(true);
      const timer = setTimeout(() => setIsFlipping(false), 500);
      prevValueRef.current = value;
      return () => clearTimeout(timer);
    }
  }, [value]);

  const displayValue = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-[72px] h-[88px] md:w-[100px] md:h-[120px] glass-card rounded-xl overflow-hidden">
        <div className="absolute inset-[1px] rounded-xl border border-gold-primary/10 pointer-events-none z-10" />
        <div className="absolute inset-x-0 top-1/2 h-[0.5px] bg-gold-primary/10 z-10" />

        <div
          className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out ${
            isFlipping ? "scale-[1.08]" : "scale-100"
          }`}
        >
          <span className="font-display text-4xl md:text-6xl font-bold text-gold-highlight gold-text-glow tabular-nums">
            {displayValue}
          </span>
        </div>

        <div className="absolute top-2 left-2 w-1 h-1 rounded-full bg-gold-primary/20" />
        <div className="absolute top-2 right-2 w-1 h-1 rounded-full bg-gold-primary/20" />
        <div className="absolute bottom-2 left-2 w-1 h-1 rounded-full bg-gold-primary/20" />
        <div className="absolute bottom-2 right-2 w-1 h-1 rounded-full bg-gold-primary/20" />
      </div>
      <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-text-muted">
        {label}
      </span>
    </div>
  );
}

function ColonSeparator() {
  return (
    <div className="flex flex-col items-center gap-2.5 self-start mt-7 md:mt-10 mx-1 md:mx-2">
      <div className="w-1.5 h-1.5 rounded-full bg-gold-primary/60" />
      <div className="w-1.5 h-1.5 rounded-full bg-gold-primary/60" />
    </div>
  );
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isPast, setIsPast] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const update = () => {
      const result = calculateTimeLeft();
      setTimeLeft(result.timeLeft);
      setIsPast(result.isPast);
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return (
      <section className="py-20 md:py-28 px-4">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-8">
          <div className="h-[120px]" />
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="max-w-3xl mx-auto flex flex-col items-center gap-10 z-10 relative"
      >
        {isPast ? (
          <>
            <div className="flex flex-col items-center gap-3">
              <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold-accent">
                The moment is here
              </span>
              <div className="w-12 h-[0.5px] bg-gold-accent/40" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="glass-card rounded-2xl px-10 py-12 md:px-16 md:py-14 text-center relative"
            >
              <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold-accent/40" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-accent/40" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold-accent/40" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold-accent/40" />

              <h3 className="font-display text-3xl md:text-5xl text-gold-highlight font-bold tracking-wide gold-text-glow">
                The Celebration Has Begun
              </h3>
            </motion.div>
          </>
        ) : (
          <>
            <div className="flex flex-col items-center gap-3">
              <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold-accent">
                The celebration begins in
              </span>
              <div className="w-12 h-[0.5px] bg-gold-accent/40" />
            </div>

            <div className="flex items-start justify-center">
              <CountdownDigit value={timeLeft.days} label="Days" />
              <ColonSeparator />
              <CountdownDigit value={timeLeft.hours} label="Hours" />
              <ColonSeparator />
              <CountdownDigit value={timeLeft.minutes} label="Minutes" />
              <ColonSeparator />
              <CountdownDigit value={timeLeft.seconds} label="Seconds" />
            </div>
          </>
        )}

        <div className="flex flex-col items-center gap-2 mt-2">
          <span className="font-display text-lg md:text-xl text-gold-highlight tracking-[0.15em] font-semibold">
            Thursday, January 7th, 2027
          </span>
          <span className="font-sans text-[10px] md:text-xs text-text-muted tracking-[0.2em] uppercase">
            7:00 PM — Pakistan Standard Time
          </span>
        </div>
      </motion.div>
    </section>
  );
}

export default Countdown;
