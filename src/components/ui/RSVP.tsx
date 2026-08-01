"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function RSVP() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    guests: "1",
    attending: "yes",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    setSubmitted(true);
  };

  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-xl mx-auto z-10 relative">
        {/* Header with requested order */}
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

        {/* RSVP Card / Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="glass-card rounded-2xl p-6 md:p-10 relative"
        >
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <span className="text-3xl">✨</span>
              <h3 className="font-display text-2xl text-gold-highlight font-medium">
                Thank You!
              </h3>
              <p className="font-sans text-sm text-text-muted">
                Your response has been received. We look forward to celebrating with you!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block font-sans text-xs uppercase tracking-widest text-gold-accent mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-background/50 border border-gold-accent/20 text-foreground placeholder:text-text-muted/50 focus:outline-none focus:border-gold-primary transition-colors text-sm"
                />
              </div>

              {/* Attendance Choice */}
              <div>
                <label className="block font-sans text-xs uppercase tracking-widest text-gold-accent mb-2">
                  Will you be attending?
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attending: "yes" })}
                    className={`py-3 px-4 rounded-xl border text-xs uppercase tracking-wider transition-all ${
                      formData.attending === "yes"
                        ? "bg-gold-primary/20 border-gold-primary text-gold-highlight"
                        : "border-gold-accent/20 text-text-muted hover:border-gold-accent/40"
                    }`}
                  >
                    Joyfully Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attending: "no" })}
                    className={`py-3 px-4 rounded-xl border text-xs uppercase tracking-wider transition-all ${
                      formData.attending === "no"
                        ? "bg-gold-primary/20 border-gold-primary text-gold-highlight"
                        : "border-gold-accent/20 text-text-muted hover:border-gold-accent/40"
                    }`}
                  >
                    Regretfully Decline
                  </button>
                </div>
              </div>

              {/* Number of Guests */}
              {formData.attending === "yes" && (
                <div>
                  <label className="block font-sans text-xs uppercase tracking-widest text-gold-accent mb-2">
                    Number of Guests
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) =>
                      setFormData({ ...formData, guests: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-background/50 border border-gold-accent/20 text-foreground focus:outline-none focus:border-gold-primary transition-colors text-sm"
                  >
                    <option value="1" className="bg-background">1 Person</option>
                    <option value="2" className="bg-background">2 Persons</option>
                    <option value="3" className="bg-background">3 Persons</option>
                    <option value="4" className="bg-background">4+ Persons</option>
                  </select>
                </div>
              )}

              {/* Note / Message */}
              <div>
                <label className="block font-sans text-xs uppercase tracking-widest text-gold-accent mb-2">
                  Warm Wishes / Note (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Leave a message for the hosts..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-background/50 border border-gold-accent/20 text-foreground placeholder:text-text-muted/50 focus:outline-none focus:border-gold-primary transition-colors text-sm resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-accent/25 via-gold-primary/30 to-gold-accent/25 border border-gold-primary/40 text-gold-highlight font-sans text-xs uppercase tracking-[0.3em] transition-all duration-500 hover:border-gold-primary/70 hover:shadow-[0_0_30px_rgba(212,175,55,0.12)]"
              >
                Confirm RSVP
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default RSVP;