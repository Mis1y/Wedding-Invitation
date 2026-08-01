"use client";

import { useState } from "react";
import { CalendarIcon } from "@/components/icons";

const EVENT = {
  title: "Shalima Ceremony — Adan & Furqan",
  description:
    "Shalima Ceremony of Adan Asim & Furqan Ahmed Khan. Reception of Barat: 7 PM, Dinner: 8 PM.",
  location: "Viva La Vida, Garrison, Hall 5, Lahore, Pakistan",
  start: "20270107T140000Z", // 7 PM PKT = 2 PM UTC
  end: "20270108T000000Z", // midnight PKT = 7 PM UTC
};

function buildGoogleUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT.title,
    dates: `${EVENT.start}/${EVENT.end}`,
    details: EVENT.description,
    location: EVENT.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function buildIcsBlob(): Blob {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ShalimaCeremony//EN",
    "BEGIN:VEVENT",
    `DTSTART:${EVENT.start}`,
    `DTEND:${EVENT.end}`,
    `SUMMARY:${EVENT.title}`,
    `DESCRIPTION:${EVENT.description}`,
    `LOCATION:${EVENT.location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return new Blob([ics], { type: "text/calendar;charset=utf-8" });
}

export function AddToCalendar() {
  const [open, setOpen] = useState(false);

  const handleIcsDownload = () => {
    const blob = buildIcsBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shalima-ceremony.ics";
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
  };

  return (
    <div className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group/btn inline-flex items-center justify-center gap-2.5 w-full md:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold-accent/25 via-gold-primary/30 to-gold-accent/25 border border-gold-primary/40 text-gold-highlight font-sans text-xs uppercase tracking-[0.3em] transition-all duration-500 hover:border-gold-primary/70 hover:shadow-[0_0_30px_rgba(212,175,55,0.12)]"
      >
        <CalendarIcon
          className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:scale-110"
          strokeWidth={1.5}
        />
        Add to Calendar
      </button>

      {/* Dropdown */}
      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 bottom-full mb-2 z-50 min-w-[200px] glass-card rounded-xl border border-gold-primary/20 py-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
            <a
              href={buildGoogleUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-5 py-3 font-sans text-xs uppercase tracking-[0.15em] text-foreground/90 hover:bg-gold-primary/10 hover:text-gold-highlight transition-colors duration-200"
            >
              Google Calendar
            </a>
            <button
              type="button"
              onClick={handleIcsDownload}
              className="w-full text-left flex items-center gap-3 px-5 py-3 font-sans text-xs uppercase tracking-[0.15em] text-foreground/90 hover:bg-gold-primary/10 hover:text-gold-highlight transition-colors duration-200"
            >
              Apple / Outlook (.ics)
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default AddToCalendar;
